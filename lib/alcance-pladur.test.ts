import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_PLADUR_PAYLOAD,
  buildPladurPendiente,
  buildPladurReviewSections,
  showsDetalleVarios,
  validatePladurAlcancePayload,
  type AlcancePladurPayload,
} from './alcance-pladur.ts';

function basePayload(
  overrides: Partial<AlcancePladurPayload> = {},
): AlcancePladurPayload {
  return {
    ...EMPTY_PLADUR_PAYLOAD,
    trabajoTipo: 'tabique',
    aislamiento: 'si-acustico',
    zonaHumeda: 'seca',
    huecos: 'puerta',
    tamanoModo: 'm2-aprox',
    tamanoValor: '12',
    alturaEspecial: 'estandar',
    instalaciones: 'pasar-electricidad',
    acabado: 'juntas-y-alisado',
    ascensor: 'si',
    direccion: 'Carrer de Provença 100',
    codigoPostal: '08029',
    municipio: 'Barcelona',
    urgencia: 'sin-prisa',
    horario: 'laboral',
    habitada: 'si',
    nombre: 'Juliana',
    apellidos: 'Nastaro García',
    phone: '674610599',
    email: 'j@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validatePladurAlcancePayload', () => {
  it('accepts a complete pladur payload', () => {
    assert.equal(validatePladurAlcancePayload(basePayload()), null);
  });

  it('requires tamanoValor for m2 / metros lineales', () => {
    assert.match(
      validatePladurAlcancePayload(
        basePayload({ tamanoModo: 'metros-lineales', tamanoValor: '' }),
      ) || '',
      /aproximado|m²|lineales/i,
    );
  });
});

describe('showsDetalleVarios', () => {
  it('shows only for trabajoTipo=varios', () => {
    assert.equal(showsDetalleVarios('varios'), true);
    assert.equal(showsDetalleVarios('tabique'), false);
  });
});

describe('buildPladurPendiente', () => {
  it('flags zona húmeda, listo pintura, electricidad and varios sin detalle', () => {
    const pending = buildPladurPendiente(
      basePayload({
        trabajoTipo: 'varios',
        detalleVarios: [],
        zonaHumeda: 'bano',
        acabado: 'listo-pintura',
        instalaciones: 'pasar-electricidad',
      }),
      [],
    );
    assert.ok(pending.some((p) => /hidrófuga/i.test(p)));
    assert.ok(pending.some((p) => /pintura/i.test(p)));
    assert.ok(pending.some((p) => /electricista/i.test(p)));
    assert.ok(pending.some((p) => /WA/i.test(p)));
  });
});

describe('buildPladurReviewSections', () => {
  it('uses 3 review blocks for 2 body steps + docs', () => {
    const ids = buildPladurReviewSections(basePayload(), []).map((s) => s.id);
    assert.deepEqual(ids, ['tipo', 'medidas', 'docs']);
  });
});
