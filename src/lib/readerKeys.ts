/**
 * 阅读导航键。
 *
 * j / k 与上下方向键相同：先在正文里滚动，到边界才切文章。
 * l 与右方向键相同：无视滚动位置，直接切下一篇。
 * 左方向键直接切上一篇。
 */
export type NavDirection = 'up' | 'down' | 'left' | 'right'

export function navDirection(key: string): NavDirection | null {
  switch (key.toLowerCase()) {
    case 'k':
    case 'arrowup':
      return 'up'
    case 'j':
    case 'arrowdown':
      return 'down'
    case 'arrowleft':
      return 'left'
    case 'l':
    case 'arrowright':
      return 'right'
    default:
      return null
  }
}

/**
 * 非导航快捷键。
 * r 只从服务端重载已有文章列表，不让服务端去各源重新抓取。
 */
export type ReaderAction = 'reload-list'

export function readerAction(key: string): ReaderAction | null {
  switch (key.toLowerCase()) {
    case 'r':
      return 'reload-list'
    default:
      return null
  }
}
