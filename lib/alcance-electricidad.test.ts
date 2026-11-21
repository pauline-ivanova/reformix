import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_ELECTRICIDAD_PAYLOAD,
  validateElectricidadAlcancePayload,
  type AlcanceElectricidadPayload,
} from './alcance-electricidad.ts';

function base(overrides: Partial<AlcanceElectricidadPayload> = {}): AlcanceElectricidadPayload {
  return {
    ...EMPTY_ELECTRICIDAD_PAYLOAD,
    trabajoTipo: 'mas-puntos',
    zona: 'cocina',
    cargas: ['induccion'],
    retirada: 'dejar',
    metrosOEstancias: 'varias',
    viviendaHabitada: 'si',
    obraParalela: 'no',
    ascensor: 'si',
    habitada: 'si',
    direccion: 'Carrer de Provença 100',
    codigoPostal: '08029',
    municipio: 'Barcelona',
    urgencia: '2-4-semanas',
    horario: 'laboral',
    nombre: 'Juliana',
    apellidos: 'Nastaro García',
    phone: '674610599',
    email: 'j@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validateElectricidadAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateElectricidadAlcancePayload(base()), null);
  });
});