import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_RESTAURANTES_PAYLOAD,
  buildRestaurantesPendiente,
  validateRestaurantesAlcancePayload,
  type AlcanceRestaurantesPayload,
} from './alcance-restaurantes.ts';

function base(
  overrides: Partial<AlcanceRestaurantesPayload> = {},
): AlcanceRestaurantesPayload {
  return {
    ...EMPTY_RESTAURANTES_PAYLOAD,
    zonas: 'cocina-y-sala',
    cierre: '1-2-semanas',
    horario: 'solo-fuera-servicio',
    extraccion: 'nuevo-conducto',
    zonaAlimentos: 'acabados-higienicos',
    materiales: 'reformix',
    metros: '80-150',
    plano: 'visita',
    acceso: 'dificil',
    direccion: 'Carrer de Mallorca 200',
    codigoPostal: '08036',
    municipio: 'Barcelona',
    urgencia: 'urgente',
    habitada: 'a-ratos',
    nombre: 'Pau',
    apellidos: 'García',
    phone: '611111111',
    email: 'p@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validateRestaurantesAlcancePayload', () => {
  it('accepts complete payload', () => {
    assert.equal(validateRestaurantesAlcancePayload(base()), null);
  });
});

describe('buildRestaurantesPendiente', () => {
  it('flags nuevo conducto', () => {
    const p = buildRestaurantesPendiente(base(), []);
    assert.ok(p.some((x) => /conducto/i.test(x)));
  });
});