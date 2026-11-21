import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_HABITACIONES_PAYLOAD,
  buildHabitacionesPendiente,
  buildHabitacionesReviewSections,
  validateHabitacionesAlcancePayload,
  type AlcanceHabitacionesPayload,
} from './alcance-habitaciones.ts';

function basePayload(
  overrides: Partial<AlcanceHabitacionesPayload> = {},
): AlcanceHabitacionesPayload {
  return {
    ...EMPTY_HABITACIONES_PAYLOAD,
    numHab: '2',
    alcanceTipo: 'acabados',
    armario: 'a-medida',
    suelo: 'cambiar',
    aislamiento: 'trasdosado-acustico',
    materiales: 'mixto',
    tamanoModo: 'm2-aprox',
    tamanoValor: '30',
    ilum: 'mas-puntos',
    viviendaHabitada: 'por-habitaciones',
    habitada: 'a-ratos',
    ascensor: 'si',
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

describe('validateHabitacionesAlcancePayload', () => {
  it('accepts a complete habitaciones payload', () => {
    assert.equal(validateHabitacionesAlcancePayload(basePayload()), null);
  });
});

describe('buildHabitacionesPendiente', () => {
  it('flags trasdosado and a medida', () => {
    const pending = buildHabitacionesPendiente(basePayload(), []);
    assert.ok(pending.some((p) => /trasdosado/i.test(p)));
    assert.ok(pending.some((p) => /carpinter/i.test(p)));
  });
});

describe('buildHabitacionesReviewSections', () => {
  it('uses 3 review blocks for 2 body steps + docs', () => {
    const ids = buildHabitacionesReviewSections(basePayload(), []).map(
      (s) => s.id,
    );
    assert.deepEqual(ids, ['alcance', 'medidas', 'docs']);
  });
});