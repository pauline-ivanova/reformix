import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_RECIBIDORES_PAYLOAD,
  buildRecibidoresPendiente,
  buildRecibidoresReviewSections,
  validateRecibidoresAlcancePayload,
  type AlcanceRecibidoresPayload,
} from './alcance-recibidores.ts';

function basePayload(
  overrides: Partial<AlcanceRecibidoresPayload> = {},
): AlcanceRecibidoresPayload {
  return {
    ...EMPTY_RECIBIDORES_PAYLOAD,
    zona: 'recibidor',
    alcanceTipo: 'acabados-y-almacenaje',
    almacenaje: 'armario-estrecho',
    suelo: 'cambiar',
    ilum: 'nueva-y-espejo',
    cuadro: 'ocultar-pladur',
    materiales: 'reformix',
    tamanoModo: 'metros-lineales',
    tamanoValor: '4',
    anchoPasillo: 'menos-90',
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

describe('validateRecibidoresAlcancePayload', () => {
  it('accepts a complete recibidores payload', () => {
    assert.equal(validateRecibidoresAlcancePayload(basePayload()), null);
  });
});

describe('buildRecibidoresPendiente', () => {
  it('flags ancho estrecho and cuadro pladur', () => {
    const pending = buildRecibidoresPendiente(basePayload(), []);
    assert.ok(pending.some((p) => /viabilidad/i.test(p)));
    assert.ok(pending.some((p) => /pladur/i.test(p)));
  });
});

describe('buildRecibidoresReviewSections', () => {
  it('uses 3 review blocks for 2 body steps + docs', () => {
    const ids = buildRecibidoresReviewSections(basePayload(), []).map(
      (s) => s.id,
    );
    assert.deepEqual(ids, ['alcance', 'medidas', 'docs']);
  });
});