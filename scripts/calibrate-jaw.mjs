// Laboratory-only, read-only calibration of fixed mechanical parameters.
// Runs the exact existing rig test suite against isolated temporary modules.
// Nothing in this script selects a profile in production, modifies tracked files,
// weakens tests, or authorizes deployment. A candidate needs a new reviewed commit.
import {readFile,writeFile,rm} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const source=await readFile('src/lab/rig.mjs','utf8');
const suite=await readFile('tests/rig.test.mjs','utf8');
const current=source.match(/const TOE_LENGTH=(\.[0-9]+),/);
if(!current)throw Error('missing toe length');
const candidates=[
 {toe:.24,closed:.32,friction:.72},{toe:.24,closed:.325,friction:.72},
 {toe:.24,closed:.33,friction:.72},{toe:.24,closed:.335,friction:.72},
 {toe:.24,closed:.345,friction:.72},{toe:.24,closed:.35,friction:.72},
 {toe:.24,closed:.36,friction:.72},{toe:.24,closed:.37,friction:.72},
 {toe:.24,closed:.33,friction:.64},{toe:.24,closed:.34,friction:.64},
 {toe:.24,closed:.35,friction:.64},{toe:.24,closed:.36,friction:.64},
 {toe:.22,closed:.34,friction:.72},{toe:.22,closed:.35,friction:.72}
];
const results=[];
for(const [i,p] of candidates.entries()){
 const mod='src/lab/.trial-'+i+'.mjs',test='tests/.trial-'+i+'.mjs';
 try{
  const candidate=source.replace(current[0],'const TOE_LENGTH='+p.toe+',').replace(/CLOSED=\.[0-9]+,/, 'CLOSED='+p.closed+',').replaceAll('.setFriction(.72)','.setFriction('+p.friction+')');
  await writeFile(mod,candidate);await writeFile(test,suite.replace('../src/lab/rig.mjs','../'+mod));
  const run=spawnSync(process.execPath,['--test',test],{encoding:'utf8',timeout:30000,maxBuffer:4*1024*1024});
  const out=(run.stdout||'')+'\n'+(run.stderr||'');
  const line=out.split('\n').find(x=>x.startsWith('# RELEASE_SWEEP_NEW '));
  const sweep=line?JSON.parse(line.slice('# RELEASE_SWEEP_NEW '.length)):null;
  const r={...p,passed:run.status===0,failures:out.split('\n').filter(x=>/^not ok /.test(x)),wins:sweep?sweep.filter(x=>x.win===1).length:null,hangs:sweep?sweep.filter(x=>x.hang).length:null};
  results.push(r);console.log('CALIBRATION '+JSON.stringify(r));
 }finally{await rm(mod,{force:true});await rm(test,{force:true});}
}
console.log('CALIBRATION_SUMMARY '+JSON.stringify(results));
