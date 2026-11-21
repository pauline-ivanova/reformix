import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_TERRAZAS_PAYLOAD,
  buildTerrazasPendiente,
  buildTerrazasReviewSections,
  validateTerrazasAlcancePayload,
  type AlcanceTerrazasPayload,
} from './alcance-terrazas.ts';

function basePayload(
  overrides: Partial<AlcanceTerrazasPayload> = {},
): AlcanceTerrazasPayload {
  return {
    ...EMPTY_TERRAZAS_PAYLOAD,
    tipoEspacio: 'terraza',
    alcanceTipo: 'integral',
    impermeab: 'dudas-filtraciones',
    suelo: 'ceramica',
    extras: ['punto-luz'],
    materiales: 'reformix',
    tamanoModo: 'm2-aprox',
    tamanoValor: '12',
    acceso: 'ascensor',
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

describe('validateTerrazasAlcancePayload', () => {
  it('accepts a complete terrazas payload', () => {
    assert.equal(validateTerrazasAlcancePayload(basePayload()), null);
  });
});

describe('buildTerrazasPendiente', () => {
  it('flags filtraciones and extras oficios', () => {
    const pending = buildTerrazasPendiente(basePayload(), []);
    assert.ok(pending.some((p) => /ciegas|filtraciones/i.test(p)));
    assert.ok(pending.some((p) => /oficios/i.test(p)));
  });
});

describe('buildTerrazasReviewSections', () => {
  it('uses 3 review blocks for 2 body steps + docs', () => {
    const ids = buildTerrazasReviewSections(basePayload(), []).map((s) => s.id);
    assert.deepEqual(ids, ['alcance', 'medidas', 'docs']);
  });
});