import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  formatVisitTrailHtml,
  formatVisitTrailText,
  normalizeVisitTrail,
  VISIT_TRAIL_MAX,
} from './visit-trail.ts';

describe('normalizeVisitTrail', () => {
  it('returns empty trail for invalid input', () => {
    assert.deepEqual(normalizeVisitTrail(null), {
      externalReferrer: null,
      paths: [],
    });
    assert.deepEqual(normalizeVisitTrail('x'), {
      externalReferrer: null,
      paths: [],
    });
  });

  it('keeps last N string paths and referrer', () => {
    const trail = normalizeVisitTrail({
      externalReferrer: 'https://google.com/',
      paths: ['/a', '/b', '/c', '/d', 12, ''],
    });
    assert.equal(trail.externalReferrer, 'https://google.com/');
    assert.deepEqual(trail.paths, ['/b', '/c', '/d']);
    assert.equal(trail.paths.length, VISIT_TRAIL_MAX);
  });
});

describe('formatVisitTrailText', () => {
  it('formats referrer and site path', () => {
    assert.equal(
      formatVisitTrailText({
        externalReferrer: 'https://google.com/',
        paths: ['/reformas-cocinas', '/contacto'],
      }),
      'Externo: https://google.com/\nSitio: /reformas-cocinas → /contacto',
    );
  });

  it('returns No disponible when empty', () => {
    assert.equal(
      formatVisitTrailText({ externalReferrer: null, paths: [] }),
      'No disponible',
    );
  });
});

describe('formatVisitTrailHtml', () => {
  it('escapes HTML and breaks lines', () => {
    const html = formatVisitTrailHtml({
      externalReferrer: 'https://x.com/?a=<b>',
      paths: ['/a'],
    });
    assert.match(html, /&lt;b&gt;/);
    assert.match(html, /<br \/>/);
    assert.doesNotMatch(html, /<b>/);
  });
});
