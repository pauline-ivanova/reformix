import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_VENTANAS_PAYLOAD,
  buildVentanasReviewSections,
  validateVentanasAlcancePayload,
  type AlcanceVentanasPayload,
} from './alcance-ventanas.ts';

function base(overrides: Partial<AlcanceVentanasPayload> = {}): AlcanceVentanasPayload {
  return {
    ...EMPTY_VENTANAS_PAYLOAD,
    numHuecos: '3-5',
    tipos: ['ventana'],
    material: 'pvc',
    huecoObra: 'misma-medida',
    extras: ['persiana'],
    retirada: 'retirar-y-desescombro',
    medidasModo: 'medir-visita',
    planta: 'media',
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

describe('validateVentanasAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateVentanasAlcancePayload(base()), null);
  });
});

describe('buildVentanasReviewSections', () => {
  it('has four sections', () => {
    assert.equal(buildVentanasReviewSections(base(), []).length, 4);
  });
});