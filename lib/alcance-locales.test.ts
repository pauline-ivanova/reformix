import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_LOCALES_PAYLOAD,
  buildLocalesReviewSections,
  validateLocalesAlcancePayload,
  type AlcanceLocalesPayload,
} from './alcance-locales.ts';

function base(overrides: Partial<AlcanceLocalesPayload> = {}): AlcanceLocalesPayload {
  return {
    ...EMPTY_LOCALES_PAYLOAD,
    alcanceTipo: 'imagen',
    cierre: 'pocos-dias',
    focoImagen: 'escaparate',
    horario: 'noche-fds',
    diseno: 'externo',
    materiales: 'mixto',
    metros: '50-100',
    plano: 'visita',
    acceso: 'facil',
    direccion: 'Pg. de Gràcia 1',
    codigoPostal: '08008',
    municipio: 'Barcelona',
    urgencia: '2-4-semanas',
    habitada: 'si',
    nombre: 'Ana',
    apellidos: 'López',
    phone: '600000000',
    email: 'a@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validateLocalesAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateLocalesAlcancePayload(base()), null);
  });
});

describe('buildLocalesReviewSections', () => {
  it('has three sections', () => {
    assert.equal(buildLocalesReviewSections(base(), []).length, 3);
  });
});