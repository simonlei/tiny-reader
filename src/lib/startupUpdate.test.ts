import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  offerFromCheck,
  shouldCheckOnStartup,
  shouldShowUpdatePrompt,
  type UpdateOffer,
} from './startupUpdate.ts'

const offer: UpdateOffer = { version: '0.2.0', notes: '修复列表滚动' }

describe('shouldCheckOnStartup', () => {
  it('每次启动只查一次', () => {
    assert.equal(shouldCheckOnStartup(false), true)
    assert.equal(shouldCheckOnStartup(true), false)
  })
})

describe('offerFromCheck', () => {
  it('已是最新版时不询问', () => {
    assert.equal(offerFromCheck(null), null)
  })

  it('有新版本时带上版本号和说明', () => {
    assert.deepEqual(offerFromCheck({ version: '0.2.0', notes: '修复列表滚动' }), offer)
    assert.deepEqual(offerFromCheck({ version: '0.2.0', notes: null }), {
      version: '0.2.0',
      notes: null,
    })
  })

  it('检查失败时不打扰用户', () => {
    assert.equal(offerFromCheck(null, true), null)
    assert.equal(offerFromCheck({ version: '0.2.0', notes: null }, true), null)
  })

  it('版本号是空白时不询问', () => {
    assert.equal(offerFromCheck({ version: '   ', notes: '说明' }), null)
  })
})

describe('shouldShowUpdatePrompt', () => {
  const clear = {
    settingsOpen: false,
    feedOpen: false,
    recommendOpen: false,
    importOpen: false,
  }

  it('没有更新时不弹', () => {
    assert.equal(shouldShowUpdatePrompt(null, clear), false)
  })

  it('有更新且没有别的对话框时弹', () => {
    assert.equal(shouldShowUpdatePrompt(offer, clear), true)
  })

  it('设置、订阅、推荐、导入任一开着就不弹', () => {
    assert.equal(shouldShowUpdatePrompt(offer, { ...clear, settingsOpen: true }), false)
    assert.equal(shouldShowUpdatePrompt(offer, { ...clear, feedOpen: true }), false)
    assert.equal(shouldShowUpdatePrompt(offer, { ...clear, recommendOpen: true }), false)
    assert.equal(shouldShowUpdatePrompt(offer, { ...clear, importOpen: true }), false)
  })
})
