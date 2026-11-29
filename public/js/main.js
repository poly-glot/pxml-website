import { initCompareSwitch } from './compare-switch.js';
import { initCopyCommand } from './copy-command.js';
import { initLiveDemo } from './live-demo.js';
import { initMeteorSky } from './meteor-sky.js';
import { initPipelineSteps } from './pipeline-steps.js';

const calmMotion = matchMedia('(prefers-reduced-motion: reduce)');

initLiveDemo(document.querySelector('[data-demo]'));
initPipelineSteps(document.querySelector('[data-steps]'), document.querySelector('[data-pipeline]'));
initCopyCommand(document.querySelector('[data-copy]'));
initCompareSwitch(document.querySelector('[data-compare]'));
initMeteorSky(document.querySelector('[data-sky]'), { calmMotion });
