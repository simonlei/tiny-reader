/** 把 catch 到的值收成可读文字。Tauri 的 invoke 失败时抛的是字符串，没有 message。 */
export function formatCaught(error: unknown, fallback = '更新失败'): string {
  if (typeof error === 'string') {
    const text = error.trim()
    return text || fallback
  }
  if (error instanceof Error) {
    const text = error.message.trim()
    return text || fallback
  }
  if (error && typeof error === 'object' && 'message' in error) {
    const message = (error as { message: unknown }).message
    if (typeof message === 'string' && message.trim()) return message.trim()
  }
  return fallback
}

/** 安装已经写进磁盘，只是随后的重启没成功。 */
export function failureAfterInstall(error: unknown): string {
  const reason = formatCaught(error, '')
  const base = '新版本已经安装，自动重启没有成功。请退出后重新打开。'
  return reason ? `${base}${reason}` : base
}
