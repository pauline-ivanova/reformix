import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_FONTANERIA_PAYLOAD,
  habitadaFromViviendaFontaneria,
  validateFontaneriaAlcancePayload,
  type AlcanceFontaneriaPayload,
} from './alcance-fontaneria.ts';

function base(overrides: Partial<AlcanceFontaneriaPayload> = {}): AlcanceFontaneriaPayload {
  return {
    ...EMPTY_FONTANERIA_PAYLOAD,
    trabajoTipo: 'averia',
    zona: 'bano',
    alcanceDetalle: 'un-punto',
    urgenciaAgua: 'fuga-activa',
    calefaccion: 'no',
    viviendaHabitada: 'si',
    tipoInmueble: 'piso',
    acceso: 'facil',
    ascensor: 'si',
    habitada: 'si',
    direccion: 'Carrer de Provença 100',
    codigoPostal: '08029',
    municipio: 'Barcelona',
    urgencia: 'urgente',
    horario: 'laboral',
    nombre: 'Juliana',
    apellidos: 'Nastaro García',
    phone: '674610599',
    email: 'j@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('habitadaFromViviendaFontaneria', () => {
  it('maps parcial to a-ratos', () => {
    assert.equal(habitadaFromViviendaFontaneria('parcial'), 'a-ratos');
  });
});

describe('validateFontaneriaAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateFontaneriaAlcancePayload(base()), null);
  });
});