import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_AISLAMIENTO_PAYLOAD,
  needsAislamientoTamanoValor,
  validateAislamientoAlcancePayload,
  type AlcanceAislamientoPayload,
} from './alcance-aislamiento.ts';

function base(overrides: Partial<AlcanceAislamientoPayload> = {}): AlcanceAislamientoPayload {
  return {
    ...EMPTY_AISLAMIENTO_PAYLOAD,
    objetivo: 'ambos',
    metodo: 'trasdosado-interior',
    condensacion: 'no',
    zonas: ['fachada'],
    perdidaEspacio: 'si',
    tamanoModo: 'm2-aprox',
    tamanoValor: '40',
    viviendaHabitada: 'si',
    tipoInmueble: 'piso',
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

describe('needsAislamientoTamanoValor', () => {
  it('true for m2-aprox', () => {
    assert.equal(needsAislamientoTamanoValor('m2-aprox'), true);
  });
});

describe('validateAislamientoAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateAislamientoAlcancePayload(base()), null);
  });
});