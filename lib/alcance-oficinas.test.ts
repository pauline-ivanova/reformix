import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_OFICINAS_PAYLOAD,
  buildOficinasPendiente,
  buildOficinasReviewSections,
  validateOficinasAlcancePayload,
  type AlcanceOficinasPayload,
} from './alcance-oficinas.ts';

function base(overrides: Partial<AlcanceOficinasPayload> = {}): AlcanceOficinasPayload {
  return {
    ...EMPTY_OFICINAS_PAYLOAD,
    alcanceTipo: 'integral',
    operar: 'cerrado',
    distribucion: 'mover-pladur',
    cableado: 'rehacer-canalizaciones',
    diseno: 'reformix',
    materiales: 'reformix',
    metros: '80-150',
    horario: 'laboral',
    plano: 'visita',
    acceso: 'ascensor-carga',
    direccion: 'Carrer de Provença 100',
    codigoPostal: '08029',
    municipio: 'Barcelona',
    urgencia: 'sin-prisa',
    habitada: 'no',
    nombre: 'Juliana',
    apellidos: 'Nastaro García',
    phone: '674610599',
    email: 'j@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validateOficinasAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateOficinasAlcancePayload(base()), null);
  });
});

describe('buildOficinasPendiente', () => {
  it('flags operar-total and canalizaciones', () => {
    const p = buildOficinasPendiente(base({ operar: 'operar-total' }), []);
    assert.ok(p.some((x) => /fases/i.test(x)));
  });
});

describe('buildOficinasReviewSections', () => {
  it('has alcance, escala, docs', () => {
    const ids = buildOficinasReviewSections(base(), []).map((s) => s.id);
    assert.deepEqual(ids, ['alcance', 'escala', 'docs']);
  });
});