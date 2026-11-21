import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_HOTELES_PAYLOAD,
  buildHotelesPendiente,
  validateHotelesAlcancePayload,
  type AlcanceHotelesPayload,
} from './alcance-hoteles.ts';

function base(overrides: Partial<AlcanceHotelesPayload> = {}): AlcanceHotelesPayload {
  return {
    ...EMPTY_HOTELES_PAYLOAD,
    zonas: 'habitaciones-y-comunes',
    operacion: 'por-plantas',
    numHab: '31-80',
    banosHab: 'integral-bano',
    materiales: 'reformix',
    plazo: 'si-cerrada',
    plano: 'visita',
    horario: 'noche',
    direccion: 'Gran Via 600',
    codigoPostal: '08007',
    municipio: 'Barcelona',
    urgencia: 'sin-prisa',
    habitada: 'si',
    nombre: 'Laura',
    apellidos: 'Ruiz',
    phone: '644444444',
    email: 'l@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validateHotelesAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateHotelesAlcancePayload(base()), null);
  });
});

describe('buildHotelesPendiente', () => {
  it('flags integral baño', () => {
    const p = buildHotelesPendiente(base(), []);
    assert.ok(p.some((x) => /húmedos/i.test(x)));
  });
});