import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_ALICATADO_PAYLOAD,
  buildAlicatadoPendiente,
  buildAlicatadoReviewSections,
  validateAlicatadoAlcancePayload,
  type AlcanceAlicatadoPayload,
} from './alcance-alicatado.ts';

function basePayload(
  overrides: Partial<AlcanceAlicatadoPayload> = {},
): AlcanceAlicatadoPayload {
  return {
    ...EMPTY_ALICATADO_PAYLOAD,
    superficie: 'paredes-y-suelo',
    zona: 'bano',
    soporte: 'derribo-reformix',
    impermeabilizacion: 'plato-ducha',
    formato: 'gran-formato',
    aporteMaterial: 'cliente',
    tamanoModo: 'm2-aprox',
    tamanoValor: '18',
    ascensor: 'si',
    descarga: 'si',
    direccion: 'Carrer de Provença 100',
    codigoPostal: '08029',
    municipio: 'Barcelona',
    urgencia: 'sin-prisa',
    horario: 'laboral',
    habitada: 'no',
    nombre: 'Juliana',
    apellidos: 'Nastaro García',
    phone: '674610599',
    email: 'j@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validateAlicatadoAlcancePayload', () => {
  it('accepts a complete alicatado payload', () => {
    assert.equal(validateAlicatadoAlcancePayload(basePayload()), null);
  });

  it('requires m2 when tamanoModo is m2-aprox', () => {
    assert.match(
      validateAlicatadoAlcancePayload(
        basePayload({ tamanoModo: 'm2-aprox', tamanoValor: '' }),
      ) || '',
      /m²/i,
    );
  });
});

describe('buildAlicatadoPendiente', () => {
  it('flags sobre-antiguo, gran formato and baño+plato', () => {
    const pending = buildAlicatadoPendiente(
      basePayload({ soporte: 'sobre-antiguo' }),
      [],
    );
    assert.ok(pending.some((p) => /adherencia|visita/i.test(p)));
    assert.ok(pending.some((p) => /gran formato|nivel/i.test(p)));
    assert.ok(pending.some((p) => /baños/i.test(p)));
  });
});

describe('buildAlicatadoReviewSections', () => {
  it('uses 3 review blocks', () => {
    const ids = buildAlicatadoReviewSections(basePayload(), []).map((s) => s.id);
    assert.deepEqual(ids, ['alcance', 'medidas', 'docs']);
  });
});
