import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_COCINAS_PAYLOAD,
  buildCocinasPendiente,
  buildCocinasReviewSections,
  validateCocinasAlcancePayload,
  type AlcanceCocinasPayload,
} from './alcance-cocinas.ts';

function basePayload(
  overrides: Partial<AlcanceCocinasPayload> = {},
): AlcanceCocinasPayload {
  return {
    ...EMPTY_COCINAS_PAYLOAD,
    alcanceTipo: 'integral',
    cambioLayout: 'igual',
    mueblesPlan: 'nuevos-reformix',
    materialesCliente: 'reformix',
    encimera: 'laminada',
    fontaneriaAlcance: 'mismas-tomas',
    electricidadAlcance: 'adaptar-placa-horno',
    cocinaGas: 'induccion-vitro',
    extraccion: 'conducto-ok',
    acabados: ['alicatado', 'pintura'],
    tamanoModo: 'm2-aprox',
    tamanoValor: '9 m²',
    cocinaDuranteObra: 'provisional',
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

describe('validateCocinasAlcancePayload', () => {
  it('accepts a complete cocinas payload', () => {
    assert.equal(validateCocinasAlcancePayload(basePayload()), null);
  });

  it('requires marca when muebles are client-supplied', () => {
    assert.match(
      validateCocinasAlcancePayload(
        basePayload({ mueblesPlan: 'nuevos-cliente', marcaMuebles: '' }),
      ) || '',
      /marca/i,
    );
  });

  it('requires tamanoValor for m2 / ml modes', () => {
    assert.match(
      validateCocinasAlcancePayload(
        basePayload({ tamanoModo: 'metros-lineales', tamanoValor: '' }),
      ) || '',
      /tamaño|valor/i,
    );
  });
});

describe('buildCocinasPendiente', () => {
  it('flags layout changes and montaje handoff', () => {
    const pending = buildCocinasPendiente(
      basePayload({
        cambioLayout: 'abrir-salon',
        alcanceTipo: 'muebles-encimera',
        fontaneriaAlcance: 'no-tocar',
        electricidadAlcance: 'no-tocar',
        encimera: 'piedra-cuarzo',
      }),
      [],
    );
    assert.ok(pending.some((p) => /visita/i.test(p)));
    assert.ok(pending.some((p) => /marmolistas/i.test(p)));
    assert.ok(pending.some((p) => /montaje/i.test(p)));
  });
});

describe('buildCocinasReviewSections', () => {
  it('includes alcance / técnica / medidas / docs', () => {
    const ids = buildCocinasReviewSections(basePayload(), ['plano.pdf']).map(
      (s) => s.id,
    );
    assert.deepEqual(ids, ['alcance', 'tecnica', 'medidas', 'docs']);
  });
});
