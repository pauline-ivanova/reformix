import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_CARPINTERIA_PAYLOAD,
  needsCarpinteriaTamanoValor,
  validateCarpinteriaAlcancePayload,
  type AlcanceCarpinteriaPayload,
} from './alcance-carpinteria.ts';

function base(overrides: Partial<AlcanceCarpinteriaPayload> = {}): AlcanceCarpinteriaPayload {
  return {
    ...EMPTY_CARPINTERIA_PAYLOAD,
    trabajoTipo: 'puertas',
    aporte: 'reformix',
    retirada: 'retirar',
    parquetDetalle: 'no-aplica',
    numPuertas: '4-8',
    tamanoModo: 'no-aplica',
    viviendaHabitada: 'si',
    ascensor: 'si',
    habitada: 'si',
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

describe('needsCarpinteriaTamanoValor', () => {
  it('false for no-aplica', () => {
    assert.equal(needsCarpinteriaTamanoValor('no-aplica'), false);
  });
});

describe('validateCarpinteriaAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateCarpinteriaAlcancePayload(base()), null);
  });
});