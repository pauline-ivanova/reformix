import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_PINTURA_PAYLOAD,
  buildPinturaPendiente,
  buildPinturaReviewSections,
  validatePinturaAlcancePayload,
  type AlcancePinturaPayload,
} from './alcance-pintura.ts';

function basePayload(
  overrides: Partial<AlcancePinturaPayload> = {},
): AlcancePinturaPayload {
  return {
    ...EMPTY_PINTURA_PAYLOAD,
    alcanceTipo: 'varias-estancias',
    estancias: ['salon', 'dormitorios'],
    estadoSoporte: 'listo',
    preparacion: 'ligera',
    carpinteria: 'puertas-y-marcos',
    materialPintura: 'reformix',
    tamanoModo: 'm2-aprox',
    tamanoValor: '70',
    viviendaHabitada: 'si-proteccion',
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

describe('validatePinturaAlcancePayload', () => {
  it('accepts a complete pintura payload', () => {
    assert.equal(validatePinturaAlcancePayload(basePayload()), null);
  });

  it('requires estancias when not vivienda completa', () => {
    assert.match(
      validatePinturaAlcancePayload(
        basePayload({ alcanceTipo: 'una-estancia', estancias: [] }),
      ) || '',
      /estancias/i,
    );
  });
});

describe('buildPinturaPendiente', () => {
  it('flags humedad and solo carpintería', () => {
    const pending = buildPinturaPendiente(
      basePayload({
        estadoSoporte: 'manchas-humedad',
        alcanceTipo: 'solo-carpinteria',
        estancias: [],
        preparacion: 'completa',
      }),
      [],
    );
    assert.ok(pending.some((p) => /humedad/i.test(p)));
    assert.ok(pending.some((p) => /carpinter/i.test(p)));
    assert.ok(pending.some((p) => /fotos/i.test(p)));
  });
});

describe('buildPinturaReviewSections', () => {
  it('uses 3 review blocks for 2 body steps + docs', () => {
    const ids = buildPinturaReviewSections(basePayload(), []).map((s) => s.id);
    assert.deepEqual(ids, ['alcance', 'medidas', 'docs']);
  });
});
