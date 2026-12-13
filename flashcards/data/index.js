import gs from './gs.js';
import ar from './ar.js';
import wk from './wk.js';
import pc from './pc.js';
import mk from './mk.js';
import ei from './ei.js';
import autoInfo from './auto.js';
import shopInfo from './shop.js';
import mc from './mc.js';
import ao from './ao.js';

// extra card packs, appended after the original cards so saved ids stay the same
import extraGs from './extra/gs.js';
import extraAr from './extra/ar.js';
import extraWk from './extra/wk.js';
import extraPc from './extra/pc.js';
import extraMk from './extra/mk.js';
import extraEi from './extra/ei.js';
import extraAi from './extra/ai.js';
import extraSi from './extra/si.js';
import extraMc from './extra/mc.js';
import extraAo from './extra/ao.js';

const merge = (subject, extra) => ({ ...subject, cards: [...subject.cards, ...extra] });

export default [
  merge(gs, extraGs),
  merge(ar, extraAr),
  merge(wk, extraWk),
  merge(pc, extraPc),
  merge(mk, extraMk),
  merge(ei, extraEi),
  merge(autoInfo, extraAi),
  merge(shopInfo, extraSi),
  merge(mc, extraMc),
  merge(ao, extraAo),
];
