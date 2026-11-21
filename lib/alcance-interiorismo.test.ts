import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_INTERIORISMO_PAYLOAD,
  buildInteriorismoPendiente,
  buildInteriorismoReviewSections,
  validateInteriorismoAlcancePayload,
  type AlcanceInteriorismoPayload,
} from './alcance-interiorismo.ts';

function basePayload(
  overrides: Partial<AlcanceInteriorismoPayload> = {},
): AlcanceInteriorismoPayload {
  return {
    ...EMPTY_INTERIORISMO_PAYLOAD,
    rol: 'coordinacion-obra',
    alcanceObra: 'parcial',
    marcaBlanca: 'si-total',
    materiales: 'estudio-define',
    comunidad: 'gestiona-estudio',
    metros: '120-200',
    docs: 'no',
    plazo: 'cerrado-con-penalizacion',
    tipoLocal: 'vivienda',
    habitada: 'a-ratos',
    direccion: 'Carrer de Provença 100',
    codigoPostal: '08029',
    municipio: 'Barcelona',
    urgencia: 'sin-prisa',
    horario: 'laboral',
    nombre: 'Estudio',
    apellidos: 'Luz BC',
    phone: '674610599',
    email: 'studio@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validateInteriorismoAlcancePayload', () => {
  it('accepts a complete interiorismo payload', () => {
    assert.equal(validateInteriorismoAlcancePayload(basePayload()), null);
  });
});

describe('buildInteriorismoPendiente', () => {
  it('flags docs, marca blanca and plazo', () => {
    const pending = buildInteriorismoPendiente(basePayload(), []);
    assert.ok(pending.some((p) => /precio/i.test(p)));
    assert.ok(pending.some((p) => /Marca blanca/i.test(p)));
    assert.ok(pending.some((p) => /contrato/i.test(p)));
  });
});

describe('buildInteriorismoReviewSections', () => {
  it('uses 3 review blocks for 2 body steps + docs', () => {
    const ids = buildInteriorismoReviewSections(basePayload(), []).map(
      (s) => s.id,
    );
    assert.deepEqual(ids, ['colaboracion', 'proyecto', 'docs']);
  });
});