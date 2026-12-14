import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { navDirection, readerAction } from './readerKeys.ts'

describe('navDirection', () => {
  it('j 与下方向键相同，先滚动再切下一篇', () => {
    assert.equal(navDirection('j'), 'down')
    assert.equal(navDirection('arrowdown'), 'down')
    assert.equal(navDirection('J'), 'down')
  })

  it('k 与上方向键相同，先滚动再切上一篇', () => {
    assert.equal(navDirection('k'), 'up')
    assert.equal(navDirection('arrowup'), 'up')
  })

  it('l 与右方向键相同，直接切下一篇', () => {
    assert.equal(navDirection('l'), 'right')
    assert.equal(navDirection('L'), 'right')
    assert.equal(navDirection('arrowright'), 'right')
  })

  it('左方向键直接切上一篇', () => {
    assert.equal(navDirection('arrowleft'), 'left')
  })

  it('其它按键不参与上下左右导航', () => {
    assert.equal(navDirection('h'), null)
    assert.equal(navDirection('s'), null)
    assert.equal(navDirection('enter'), null)
  })
})

describe('readerAction', () => {
  it('r 从服务端重载文章列表，不触发各源重新抓取', () => {
    assert.equal(readerAction('r'), 'reload-list')
    assert.equal(readerAction('R'), 'reload-list')
  })
})
