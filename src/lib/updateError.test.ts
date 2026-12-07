import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { failureAfterInstall, formatCaught } from './updateError.ts'

describe('formatCaught', () => {
  it('原样显示 Tauri 抛出的字符串，而不是去读并不存在的 message', () => {
    assert.equal(formatCaught('plugin process not found'), 'plugin process not found')
  })

  it('Error 显示 message', () => {
    assert.equal(formatCaught(new Error('下载不完整：1/2')), '下载不完整：1/2')
  })

  it('带 message 字段的对象显示这段文字', () => {
    assert.equal(formatCaught({ message: '签名校验失败' }), '签名校验失败')
  })

  it('没有可用文字时用兜底', () => {
    assert.equal(formatCaught(undefined), '更新失败')
    assert.equal(formatCaught(null), '更新失败')
    assert.equal(formatCaught('   '), '更新失败')
    assert.equal(formatCaught({ message: 1 }), '更新失败')
    assert.equal(formatCaught(new Error('  ')), '更新失败')
  })
})

describe('failureAfterInstall', () => {
  it('安装已经完成时，说明要手动重新打开，并带上重启失败的原因', () => {
    assert.equal(
      failureAfterInstall('plugin process not found'),
      '新版本已经安装，自动重启没有成功。请退出后重新打开。plugin process not found',
    )
  })

  it('重启失败但没有原因时，只保留重新打开的说明', () => {
    assert.equal(
      failureAfterInstall(undefined),
      '新版本已经安装，自动重启没有成功。请退出后重新打开。',
    )
  })
})
