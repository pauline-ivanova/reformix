import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_CALEFACCION_PAYLOAD,
  validateCalefaccionAlcancePayload,
  type AlcanceCalefaccionPayload,
} from './alcance-calefaccion.ts';

function base(overrides: Partial<AlcanceCalefaccionPayload> = {}): AlcanceCalefaccionPayload {
  return {
    ...EMPTY_CALEFACCION_PAYLOAD,
    sistema: 'aerotermia',
    uso: 'calor-frio',
    instalacionPrevia: 'radiadores',
    retiradaPrevia: 'retirar',
    alcance: 'vivienda',
    materiales: 'reformix',
    metros: '70-100',
    viviendaHabitada: 'si',
    tipoInmueble: 'casa',
    ueFachada: 'nueva-ok',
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

describe('validateCalefaccionAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateCalefaccionAlcancePayload(base()), null);
  });
});