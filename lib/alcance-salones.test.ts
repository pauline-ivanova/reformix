import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_SALONES_PAYLOAD,
  buildSalonesPendiente,
  buildSalonesReviewSections,
  validateSalonesAlcancePayload,
  type AlcanceSalonesPayload,
} from './alcance-salones.ts';

function basePayload(
  overrides: Partial<AlcanceSalonesPayload> = {},
): AlcanceSalonesPayload {
  return {
    ...EMPTY_SALONES_PAYLOAD,
    alcanceTipo: 'acabados',
    tabiques: 'igual',
    suelo: 'cambiar',
    techoIlum: 'solo-pintura',
    paredes: 'pintura',
    materiales: 'reformix',
    tamanoModo: 'm2-aprox',
    tamanoValor: '25',
    viviendaHabitada: 'si',
    habitada: 'si',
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

describe('validateSalonesAlcancePayload', () => {
  it('accepts a complete salones payload', () => {
    assert.equal(validateSalonesAlcancePayload(basePayload()), null);
  });
});

describe('buildSalonesPendiente', () => {
  it('flags abrir cocina and falso techo', () => {
    const pending = buildSalonesPendiente(
      basePayload({
        alcanceTipo: 'abrir-cocina',
        techoIlum: 'falso-techo-y-ilum',
        paredes: 'papel',
      }),
      [],
    );
    assert.ok(pending.some((p) => /cocinas/i.test(p)));
    assert.ok(pending.some((p) => /pladur/i.test(p)));
    assert.ok(pending.some((p) => /papel/i.test(p)));
  });
});

describe('buildSalonesReviewSections', () => {
  it('uses 3 review blocks for 2 body steps + docs', () => {
    const ids = buildSalonesReviewSections(basePayload(), []).map((s) => s.id);
    assert.deepEqual(ids, ['alcance', 'medidas', 'docs']);
  });
});