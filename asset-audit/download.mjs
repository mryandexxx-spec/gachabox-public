// One public free download through the site's normal UI. No credentials, payment,
// CAPTCHA solving, private endpoints, or model publication.
import {chromium} from 'playwright';
import {resolve} from 'node:path';
import {stat} from 'node:fs/promises';
const source='https://tranducthanh0802.itch.io/toy-room-pack-35-cute-3d-toys';
const browser=await chromium.launch({headless:true});
try{
 const ctx=await browser.newContext({acceptDownloads:true});
 const downloads=[];
 ctx.on('page',p=>p.on('download',d=>downloads.push(d)));
 const page=await ctx.newPage();
 await page.goto(source,{waitUntil:'domcontentloaded',timeout:30000});
 const title=await page.title();console.log('SOURCE_TITLE '+title);
 if(!/Toy Room Pack/i.test(title))throw Error('SOURCE_PAGE_UNAVAILABLE');
 const body=await page.locator('body').innerText();
 if(!/CC BY 4\.0/i.test(body)||!/ToyRoomPack_v1\.0\.zip/i.test(body))throw Error('SOURCE_CHANGED');
 let initialClicked=false,fileClicked=false,freeClicked=false;
 for(let i=0;i<20&&!downloads.length;i++){
  const p=ctx.pages().at(-1);
  if(p.isClosed())throw Error('DOWNLOAD_PAGE_CLOSED');
  const free=p.getByText(/no thanks, just take me to the downloads/i).first();
  const file=p.locator('.upload').filter({hasText:'ToyRoomPack_v1.0.zip'}).first();
  if(!freeClicked&&await free.isVisible().catch(()=>false)){
   freeClicked=true;await free.click({timeout:5000,noWaitAfter:true});
  }else if(!fileClicked&&await file.isVisible().catch(()=>false)){
   const button=file.locator('a,button').filter({hasText:/^download$/i}).first();
   if(await button.isVisible().catch(()=>false)){fileClicked=true;await button.click({timeout:5000,noWaitAfter:true});}
  }else if(!initialClicked){
   const button=p.locator('.download_btn').first();
   const fallback=p.getByRole('link',{name:/^download( now)?$/i}).first();
   if(await button.isVisible().catch(()=>false)){initialClicked=true;await button.click({timeout:5000,noWaitAfter:true});}
   else if(await fallback.isVisible().catch(()=>false)){initialClicked=true;await fallback.click({timeout:5000,noWaitAfter:true});}
  }
  await p.waitForTimeout(1000).catch(()=>{});
 }
 if(!downloads.length)throw Error('NORMAL_FREE_DOWNLOAD_NOT_AVAILABLE');
 const d=downloads[0],name=d.suggestedFilename();
 if(name!=='ToyRoomPack_v1.0.zip')throw Error('UNEXPECTED_DOWNLOAD_NAME '+name);
 const dest=resolve(process.env.RUNNER_TEMP,'toy-room.zip');
 await d.saveAs(dest);
 const bytes=(await stat(dest)).size;
 if(bytes<1024||bytes>30*1024*1024)throw Error('ARCHIVE_SIZE_OUTSIDE_LIMIT');
 console.log('ARCHIVE_RECEIVED '+JSON.stringify({name,bytes}));
}finally{await browser.close();}
