import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_IMPERMEABILIZACIONES_PAYLOAD,
  validateImpermeabilizacionesAlcancePayload,
  type AlcanceImpermeabilizacionesPayload,
} from './alcance-impermeabilizaciones.ts';

function base(
  overrides: Partial<AlcanceImpermeabilizacionesPayload> = {},
): AlcanceImpermeabilizacionesPayload {
  return {
    ...EMPTY_IMPERMEABILIZACIONES_PAYLOAD,
    zona: 'terraza',
    motivo: 'filtracion-activa',
    sobreAntigua: 'retirar',
    acabado: 'con-pavimento',
    sistema: 'lamina',
    tamanoModo: 'm2-aprox',
    tamanoValor: '25',
    acceso: 'facil',
    tipoInmueble: 'piso',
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

describe('validateImpermeabilizacionesAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateImpermeabilizacionesAlcancePayload(base()), null);
  });
});