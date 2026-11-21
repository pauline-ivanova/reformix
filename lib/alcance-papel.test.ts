import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_PAPEL_PAYLOAD,
  buildPapelPendiente,
  buildPapelReviewSections,
  showsTipoPapel,
  validatePapelAlcancePayload,
  type AlcancePapelPayload,
} from './alcance-papel.ts';

function basePayload(
  overrides: Partial<AlcancePapelPayload> = {},
): AlcancePapelPayload {
  return {
    ...EMPTY_PAPEL_PAYLOAD,
    alcanceTipo: 'colocacion-nueva',
    estadoBase: 'pintura-lisa',
    correccionBase: 'imprimacion',
    aportePapel: 'cliente-ya-tiene',
    tipoPapel: 'rollo-53cm',
    zonaHumeda: 'no',
    tamanoModo: 'm2-aprox',
    tamanoValor: '28',
    estancias: ['dormitorios', 'salon'],
    usoDuranteObra: 'proteccion-muebles',
    habitada: 'si',
    ascensor: 'si',
    direccion: 'Carrer de Provença 100',
    codigoPostal: '08029',
    municipio: 'Barcelona',
    urgencia: 'sin-prisa',
    horario: 'laboral',
    nombre: 'Juliana',
    apellidos: 'Nastaro García',
    phone: '674610599',
    email: 'j@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validatePapelAlcancePayload', () => {
  it('accepts a complete papel payload', () => {
    assert.equal(validatePapelAlcancePayload(basePayload()), null);
  });

  it('requires tamanoValor for m2 / num-estancias', () => {
    assert.match(
      validatePapelAlcancePayload(
        basePayload({ tamanoModo: 'm2-aprox', tamanoValor: '' }),
      ) || '',
      /aproximado|m²|estancias/i,
    );
  });
});

describe('showsTipoPapel', () => {
  it('hides tipo when solo retirada', () => {
    assert.equal(showsTipoPapel('solo-retirada'), false);
    assert.equal(showsTipoPapel('colocacion-nueva'), true);
  });
});

describe('buildPapelPendiente', () => {
  it('flags irregular base, zona húmeda and papel por elegir', () => {
    const pending = buildPapelPendiente(
      basePayload({
        estadoBase: 'irregular',
        correccionBase: 'alisar-completo',
        zonaHumeda: 'si-aviso',
        aportePapel: 'cliente-por-elegir',
      }),
      [],
    );
    assert.ok(pending.some((p) => /visita|m²/i.test(p)));
    assert.ok(pending.some((p) => /húmeda|pintura/i.test(p)));
    assert.ok(pending.some((p) => /elegir|fecha/i.test(p)));
  });
});

describe('buildPapelReviewSections', () => {
  it('uses 3 review blocks for 2 body steps + docs', () => {
    const ids = buildPapelReviewSections(basePayload(), []).map((s) => s.id);
    assert.deepEqual(ids, ['alcance', 'medidas', 'docs']);
  });
});
