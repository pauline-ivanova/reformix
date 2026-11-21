import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_GIMNASIOS_PAYLOAD,
  validateGimnasiosAlcancePayload,
  type AlcanceGimnasiosPayload,
} from './alcance-gimnasios.ts';

function base(
  overrides: Partial<AlcanceGimnasiosPayload> = {},
): AlcanceGimnasiosPayload {
  return {
    ...EMPTY_GIMNASIOS_PAYLOAD,
    zonas: 'sala-y-vestuarios',
    suelo: 'tecnico-impacto',
    ventilacion: 'nuevo-sistema',
    cierre: 'por-fases',
    horario: 'mixto',
    materiales: 'mixto',
    metros: '150-400',
    plano: 'visita',
    acceso: 'facil',
    direccion: 'Carrer de Aragó 300',
    codigoPostal: '08009',
    municipio: 'Barcelona',
    urgencia: '2-4-semanas',
    habitada: 'no',
    nombre: 'Joan',
    apellidos: 'Puig',
    phone: '633333333',
    email: 'j@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validateGimnasiosAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateGimnasiosAlcancePayload(base()), null);
  });
});