/** 启动时发现的可安装版本。 */
export interface UpdateOffer {
  version: string
  notes: string | null
}

/** 这些对话框开着时，先不拿更新询问盖住它们。 */
export interface UpdatePromptBlockers {
  settingsOpen: boolean
  feedOpen: boolean
  recommendOpen: boolean
  importOpen: boolean
}

/** 每次进程启动只自动检查一次。 */
export function shouldCheckOnStartup(alreadyChecked: boolean): boolean {
  return !alreadyChecked
}

/**
 * 把一次检查结果收成待询问的更新。
 * 已是最新、检查失败、或版本号是空白时返回 null，启动时不弹错误。
 */
export function offerFromCheck(
  result: { version: string; notes: string | null } | null,
  failed = false,
): UpdateOffer | null {
  if (failed || !result) return null
  const version = result.version.trim()
  if (!version) return null
  return { version, notes: result.notes }
}

/** 有新版本、且没有别的对话框挡着时，才询问用户要不要安装。 */
export function shouldShowUpdatePrompt(
  offer: UpdateOffer | null,
  blockers: UpdatePromptBlockers,
): boolean {
  if (!offer) return false
  return !(
    blockers.settingsOpen ||
    blockers.feedOpen ||
    blockers.recommendOpen ||
    blockers.importOpen
  )
}
