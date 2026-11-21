# Alcance — Electricidad

**Slug:** `electricidad`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/electricidad`  
**Questions:** `approved` (2026-11-17, Anatoly / R1c) — feedback на сайте в рабочем порядке

## Цель

Separar **ampliar puntos / renovar instalación / cuadro / CIE**, escala y cargas especiales — presupuesto / visita.

### Драйверы (§3a)

1. Ampliar enchufes vs renovación parcial/completa vs cuadro  
2. ¿Hace falta Boletín (CIE)?  
3. Alcance: estancia / cocina / piso / local  
4. Cargas: inducción / VE / aire  
5. Retirada de instalación antigua  

**Frontera:** solo iluminación estética en una estancia → leaf de estancia; integral → flag `reformas-integrales-pisos`.

## Качество

- [x] Драйверы · [x] retirada con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Electricidad**. CTA: `/alcance-proyecto/electricidad`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Tipo + CIE + cargas |
| 2 | Obra | Escala, habitada |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `trabajoTipo` | ¿Qué necesitáis? | single **req** | `mas-puntos` · `renovar-parcial` · `renovar-completa` · `cuadro` · `boletin-cie` · `boletin-y-obra` · `no-lo-se` | Tir (CIE unificado aquí) |
| `zona` | Zona | single **req** | `estancia` · `cocina` · `piso` · `local` · `no-lo-se` | Escala |
| `cargas` | Cargas especiales | multi ≤4 | `induccion` · `carga-vehiculo` · `aire` · `ninguna` · `no-lo-se` | Potencia / cuadro |
| `retirada` | Instalación antigua | single **req** | `dejar` · `retirar-parcial` · `retirar-completa` · `no-lo-se` | Residuos / FAQ |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `metrosOEstancias` | Escala de obra | single **req** | `1-estancia` · `varias` · `piso-completo` · `no-lo-se` | Plazo |
| `viviendaHabitada` | ¿Se vive en casa? | single **req** | `si` · `no` · `parcial` · `no-lo-se` | Cortes |
| `obraParalela` | ¿Hay reforma en curso? | single **req** | `si-integral` · `si-parcial` · `no` · `no-lo-se` | Coordinación |
| `ascensor` | ¿Ascensor? | single **req** | `si` · `no` · `no-lo-se` | Logística |
| `notas` | ¿Algo crítico (potencia contratada, plazos)? | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos cuadro eléctrico, puntos a ampliar; plano si hay.

## Pendiente summary

- `trabajoTipo` ∈ {boletin-cie, boletin-y-obra} → trámite CIE  
- `cargas` con inducción/VE → revisar potencia  
- `obraParalela=si-integral` → sync integral  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
