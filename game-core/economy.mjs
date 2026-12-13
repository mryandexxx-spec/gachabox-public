// Approved numeric design B. Data is immutable; only base purchase/attempt
// rules are active in I3. I4/I5 consume the remaining approved parameters.
function freeze(o){if(o&&typeof o==='object'&&!Object.isFrozen(o)){for(const v of Object.values(o))freeze(v);Object.freeze(o)}return o}
export const FIXTURE_RULESET='i1-fixture-v1';
export const ECONOMY_RULESET='economy-b-v1';
export const COLLECTION_RULESET='economy-b-collection-v2';
export const INCOME_RULESET='economy-b-income-v3';
export const ACTIVITIES_RULESET='economy-b-activities-v4';
export const SERIES_RULESET='economy-b-series-v5';
export const CLAW_BOX_RULESET='economy-b-series-claw-box-v6';
export const FIXTURE=freeze({coins:20,tokens:8,boxCost:3,clawCost:1,rewardCoins:5,rewardTokens:2});
export const ECONOMY_B=freeze({
 coins:50,tokens:10,boxCost:10,clawCost:1,
 oddsVersion:'forest-secrets-b-v1',
 weights:{'forest-fox':2200,'forest-owl':2200,'forest-mushroom-postman':2200,'forest-firefly':1800,'forest-acorn-turtle':1100,'forest-moon-deer':500},
 daily:{coins:20,tokens:4},reserve:{coins:10,tokens:2},
 minigame:{coins:10,tokens:2},completion:{coins:20,tokens:4},
 sale:{common:2,rare:3,ultra:5,secret:8},
 exchange:{common:3,rare:5,ultra:8,secret:15},
 xp:{discovery:10,completion:30,levels:[0,20,40,70,100]},
 decorBands:{small:[10,30],furniture:[40,70],diarama:[60,100]}
});
export function rulesFor(ruleset){
 if(ruleset===FIXTURE_RULESET)return FIXTURE;
 if(ruleset===ECONOMY_RULESET||ruleset===COLLECTION_RULESET||ruleset===INCOME_RULESET||ruleset===ACTIVITIES_RULESET||ruleset===SERIES_RULESET||ruleset===CLAW_BOX_RULESET)return ECONOMY_B;
 throw Error('RULESET_MISMATCH');
}
