import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_BANOS_PAYLOAD,
  buildBanosPendiente,
  buildBanosReviewSections,
  validateBanosAlcancePayload,
  type AlcanceBanosPayload,
} from './alcance-banos.ts';

function basePayload(
  overrides: Partial<AlcanceBanosPayload> = {},
): AlcanceBanosPayload {
  return {
    ...EMPTY_BANOS_PAYLOAD,
    tipoEstancia: 'bano',
    numEstancias: '1',
    alcanceTipo: 'integral',
    cambioLayout: 'igual',
    materialesCliente: 'reformix',
    zonaDucha: 'plato-nuevo',
    impermeabilizacion: 'no-necesario',
    fontaneriaAlcance: 'mismas-tomas',
    electricidadAlcance: 'mas-puntos-luz',
    sanitarios: ['inodoro', 'lavabo-mueble'],
    acabados: ['alicatado', 'suelo'],
    tamanoModo: 'm2-aprox',
    tamanoValor: '4,5',
    habitabilidad: 'otro-bano-ok',
    ascensor: 'si',
    descarga: 'si',
    direccion: 'Carrer de Provença 100',
    codigoPostal: '08029',
    municipio: 'Barcelona',
    urgencia: 'sin-prisa',
    horario: 'laboral',
    habitada: 'si',
    nombre: 'Juliana',
    apellidos: 'Nastaro García',
    phone: '674610599',
    email: 'j@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validateBanosAlcancePayload', () => {
  it('accepts a complete baños payload', () => {
    assert.equal(validateBanosAlcancePayload(basePayload()), null);
  });

  it('requires m2 when tamanoModo is m2-aprox', () => {
    assert.match(
      validateBanosAlcancePayload(
        basePayload({ tamanoModo: 'm2-aprox', tamanoValor: '' }),
      ) || '',
      /m²|m2/i,
    );
  });

  it('rejects ninguno mixed with other sanitarios', () => {
    assert.match(
      validateBanosAlcancePayload(
        basePayload({ sanitarios: ['ninguno', 'inodoro'] }),
      ) || '',
      /ninguno/i,
    );
  });
});

describe('buildBanosPendiente', () => {
  it('flags bañera→plato, filtraciones and alicatado handoff', () => {
    const pending = buildBanosPendiente(
      basePayload({
        zonaDucha: 'banera-a-plato',
        impermeabilizacion: 'dudas-filtraciones',
        alcanceTipo: 'parcial-acabados',
        sanitarios: ['ninguno'],
        fontaneriaAlcance: 'no-tocar',
        habitabilidad: 'unico-bano',
      }),
      [],
    );
    assert.ok(pending.some((p) => /bañera|plato/i.test(p)));
    assert.ok(pending.some((p) => /filtraciones|impermeab/i.test(p)));
    assert.ok(pending.some((p) => /alicatado/i.test(p)));
    assert.ok(pending.some((p) => /único baño|unico/i.test(p)));
  });
});

describe('buildBanosReviewSections', () => {
  it('includes alcance / húmeda / medidas / docs', () => {
    const ids = buildBanosReviewSections(basePayload(), ['foto.jpg']).map(
      (s) => s.id,
    );
    assert.deepEqual(ids, ['alcance', 'humeda', 'medidas', 'docs']);
  });
});
