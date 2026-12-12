// The build selects a fixed namespace. No URL parameter or save content can
// choose another ruleset or cause an implicit migration.
import {FIXTURE_RULESET,ECONOMY_RULESET,COLLECTION_RULESET,ACTIVITIES_RULESET,SERIES_RULESET,rulesFor} from '../game-core/economy.mjs';
import {gameCoreForRuleset} from '../game-core/state.mjs';
import {DB_NAME,ECONOMY_DB_NAME,COLLECTION_DB_NAME,ACTIVITIES_DB_NAME,SERIES_DB_NAME,REVIEW_DB_NAME} from '../game-core/store.mjs';
import {reviewOnly} from '../game-series/content.mjs';
export const ACTIVE_RULESET=typeof __GACHA_RULESET__==='undefined'?FIXTURE_RULESET:__GACHA_RULESET__;
export const ACTIVE_RULES=rulesFor(ACTIVE_RULESET);
export const ACTIVE_CORE=gameCoreForRuleset(ACTIVE_RULESET);
export const IS_SERIES=ACTIVE_RULESET===SERIES_RULESET;
export const IS_ACTIVITIES=ACTIVE_RULESET===ACTIVITIES_RULESET||IS_SERIES;
export const IS_COLLECTION=ACTIVE_RULESET===COLLECTION_RULESET||IS_ACTIVITIES;
export const IS_ECONOMY=ACTIVE_RULESET===ECONOMY_RULESET||IS_COLLECTION;
export const ACTIVE_DB=IS_SERIES?(reviewOnly?REVIEW_DB_NAME:SERIES_DB_NAME):IS_ACTIVITIES?ACTIVITIES_DB_NAME:IS_COLLECTION?COLLECTION_DB_NAME:IS_ECONOMY?ECONOMY_DB_NAME:DB_NAME;
