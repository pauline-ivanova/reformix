import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_CASAS_PAYLOAD,
  buildCasasPendiente,
  buildCasasReviewSections,
  validateCasasAlcancePayload,
  type AlcanceCasasPayload,
} from './alcance-casas.ts';

function basePayload(
  overrides: Partial<AlcanceCasasPayload> = {},
): AlcanceCasasPayload {
  return {
    ...EMPTY_CASAS_PAYLOAD,
    alcanceTipo: 'envolvente',
    envolvente: ['sate', 'fachada'],
    interior: 'parcial-estancias',
    humedades: 'fachada',
    estructura: 'dudas',
    materiales: 'mixto',
    metrosCasa: '150-200',
    plantas: '2',
    habitar: 'parcial',
    habitada: 'a-ratos',
    plano: 'fotos',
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

describe('validateCasasAlcancePayload', () => {
  it('accepts a complete casas payload', () => {
    assert.equal(validateCasasAlcancePayload(basePayload()), null);
  });
});

describe('buildCasasPendiente', () => {
  it('flags estructura and humedades', () => {
    const pending = buildCasasPendiente(basePayload(), []);
    assert.ok(pending.some((p) => /técnico|visita/i.test(p)));
    assert.ok(pending.some((p) => /ciegas|Humedades/i.test(p)));
  });
});

describe('buildCasasReviewSections', () => {
  it('uses 3 review blocks for 2 body steps + docs', () => {
    const ids = buildCasasReviewSections(basePayload(), []).map((s) => s.id);
    assert.deepEqual(ids, ['alcance', 'obra', 'docs']);
  });
});