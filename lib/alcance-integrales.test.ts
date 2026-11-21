import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_INTEGRALES_PAYLOAD,
  buildIntegralesPendiente,
  buildIntegralesReviewSections,
  showsEstanciasTocadas,
  showsNumBanos,
  validateIntegralesAlcancePayload,
  type AlcanceIntegralesPayload,
} from './alcance-integrales.ts';

function basePayload(
  overrides: Partial<AlcanceIntegralesPayload> = {},
): AlcanceIntegralesPayload {
  return {
    ...EMPTY_INTEGRALES_PAYLOAD,
    alcanceTipo: 'integral-completa',
    metrosPiso: '80-100',
    redistribucion: 'tirar-tabiques',
    incluyeHumedas: 'cocina-y-banos',
    numBanos: '2',
    materiales: 'reformix-llave',
    estadoVivienda: 'vacio',
    vivirDuranteObra: 'no',
    habitada: 'no',
    plano: 'solo-fotos',
    ascensor: 'si',
    descarga: 'si',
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

describe('validateIntegralesAlcancePayload', () => {
  it('accepts a complete integrales payload', () => {
    assert.equal(validateIntegralesAlcancePayload(basePayload()), null);
  });

  it('requires estancias when parcial', () => {
    assert.match(
      validateIntegralesAlcancePayload(
        basePayload({
          alcanceTipo: 'parcial-varias-estancias',
          estanciasTocadas: [],
        }),
      ) || '',
      /estancias/i,
    );
  });
});

describe('shows helpers', () => {
  it('shows numBanos and estancias conditionally', () => {
    assert.equal(showsNumBanos('solo-banos'), true);
    assert.equal(showsNumBanos('solo-cocina'), false);
    assert.equal(showsEstanciasTocadas('acabados-sin-tirar'), true);
    assert.equal(showsEstanciasTocadas('integral-completa'), false);
  });
});

describe('buildIntegralesPendiente', () => {
  it('flags redistribución, vivir en integral and húmedas', () => {
    const pending = buildIntegralesPendiente(
      basePayload({
        vivirDuranteObra: 'si',
        habitada: 'si',
      }),
      [],
    );
    assert.ok(pending.some((p) => /visita/i.test(p)));
    assert.ok(pending.some((p) => /expectativa|FAQ/i.test(p)));
    assert.ok(pending.some((p) => /cocinas|baños/i.test(p)));
  });
});

describe('buildIntegralesReviewSections', () => {
  it('uses 3 review blocks', () => {
    const ids = buildIntegralesReviewSections(basePayload(), []).map(
      (s) => s.id,
    );
    assert.deepEqual(ids, ['alcance', 'obra', 'docs']);
  });
});
