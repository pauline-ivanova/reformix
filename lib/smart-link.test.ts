import assert from 'node:assert/strict';
import { isExternalHref, toInternalHref } from './smart-link.ts';

assert.equal(isExternalHref('/zonas/sabadell'), false);
assert.equal(isExternalHref('/contacto?service=fontaneria'), false);
assert.equal(toInternalHref('/zonas/sabadell'), '/zonas/sabadell');

assert.equal(isExternalHref('https://www.reformix.barcelona/zonas/sabadell'), false);
assert.equal(
  toInternalHref('https://www.reformix.barcelona/zonas/sabadell#cues'),
  '/zonas/sabadell#cues',
);

assert.equal(isExternalHref('https://ajuntament.barcelona.cat/eobres'), true);
assert.equal(
  toInternalHref('https://ajuntament.barcelona.cat/eobres'),
  'https://ajuntament.barcelona.cat/eobres',
);

console.log('smart-link tests: ok');
