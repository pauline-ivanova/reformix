import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_CLINICAS_PAYLOAD,
  validateClinicasAlcancePayload,
  type AlcanceClinicasPayload,
} from './alcance-clinicas.ts';

function base(overrides: Partial<AlcanceClinicasPayload> = {}): AlcanceClinicasPayload {
  return {
    ...EMPTY_CLINICAS_PAYLOAD,
    zonas: 'consultas-y-espera',
    cierre: 'por-fases',
    horario: 'solo-fuera-atencion',
    acabadosHigienicos: 'humeda-clinica',
    instalaciones: 'agua-desagues',
    materiales: 'cliente',
    metros: '150-300',
    plano: 'si-adjunto',
    acceso: 'horario-restringido',
    direccion: 'Av. Diagonal 400',
    codigoPostal: '08037',
    municipio: 'Barcelona',
    urgencia: 'sin-prisa',
    habitada: 'si',
    nombre: 'Marta',
    apellidos: 'Serra',
    phone: '622222222',
    email: 'm@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validateClinicasAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateClinicasAlcancePayload(base()), null);
  });
});