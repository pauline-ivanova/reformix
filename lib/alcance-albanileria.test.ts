import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_ALBANILERIA_PAYLOAD,
  validateAlbanileriaAlcancePayload,
  type AlcanceAlbanileriaPayload,
} from './alcance-albanileria.ts';

function base(overrides: Partial<AlcanceAlbanileriaPayload> = {}): AlcanceAlbanileriaPayload {
  return {
    ...EMPTY_ALBANILERIA_PAYLOAD,
    trabajoTipo: 'tabiques',
    residuos: 'con-desescombro',
    oficios: 'electricidad',
    estructura: 'posible',
    materiales: 'reformix',
    tamanoModo: 'medir-visita',
    viviendaHabitada: 'no',
    ascensor: 'si',
    habitada: 'no',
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

describe('validateAlbanileriaAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateAlbanileriaAlcancePayload(base()), null);
  });
});