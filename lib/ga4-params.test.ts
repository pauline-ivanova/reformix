import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { inferContactChannel, inferServiceFromPath } from './ga4-params.ts'

describe('inferServiceFromPath', () => {
  it('returns empty for home and non-service hubs', () => {
    assert.equal(inferServiceFromPath('/'), '')
    assert.equal(inferServiceFromPath('/contacto'), '')
    assert.equal(inferServiceFromPath('/contacto#form'), '')
    assert.equal(inferServiceFromPath('/cookies'), '')
    assert.equal(inferServiceFromPath('/privacidad'), '')
    assert.equal(inferServiceFromPath('/aviso-legal'), '')
    assert.equal(inferServiceFromPath('/alcance-proyecto/montaje-muebles-cocinas'), '')
  })

  it('returns service slug from landing paths', () => {
    assert.equal(inferServiceFromPath('/reformas-cocinas'), 'reformas-cocinas')
    assert.equal(inferServiceFromPath('/reformas-cocinas/'), 'reformas-cocinas')
    assert.equal(inferServiceFromPath('/fontaneria?x=1'), 'fontaneria')
  })
})

describe('inferContactChannel', () => {
  it('detects tel: as phone', () => {
    assert.equal(inferContactChannel('tel:+34642029572'), 'phone')
    assert.equal(inferContactChannel('TEL:+34 642 029 572'), 'phone')
  })

  it('detects WhatsApp hosts', () => {
    assert.equal(inferContactChannel('https://wa.me/34642029572'), 'whatsapp')
    assert.equal(
      inferContactChannel('https://api.whatsapp.com/send?phone=34642029572'),
      'whatsapp',
    )
    assert.equal(
      inferContactChannel('https://www.whatsapp.com/send?phone=34642029572'),
      'whatsapp',
    )
  })

  it('returns null for internal CTAs and other externals', () => {
    assert.equal(inferContactChannel('/contacto'), null)
    assert.equal(inferContactChannel('/contacto#form'), null)
    assert.equal(inferContactChannel('https://www.google.com/maps'), null)
    assert.equal(inferContactChannel(''), null)
  })
})
