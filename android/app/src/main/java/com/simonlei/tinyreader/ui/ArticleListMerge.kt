package com.simonlei.tinyreader.ui

import com.simonlei.tinyreader.data.Article

/** 翻页前的列表快照。 */
internal data class ArticleListSnapshot(
    val articles: List<Article>,
    val selectedId: Long?,
    val total: Int,
)

/** 合并一页之后的列表。 */
internal data class MergedArticleList(
    val articles: List<Article>,
    val selectedId: Long?,
    val total: Int,
)

internal fun mergeArticlePage(
    current: ArticleListSnapshot,
    pageItems: List<Article>,
    pageTotal: Int,
    reset: Boolean,
): MergedArticleList {
    val merged: List<Article>
    var selected = current.selectedId
    if (reset) {
        merged = pageItems
        if (pageItems.none { it.id == current.selectedId }) {
            selected = pageItems.firstOrNull()?.id
        }
    } else {
        val known = current.articles.mapTo(HashSet()) { it.id }
        merged = current.articles + pageItems.filter { it.id !in known }
        if (selected == null) selected = merged.firstOrNull()?.id
    }
    // 未读过滤下，服务端 total 是「此刻还没读的篇数」。连续阅读会把前面的文章标成已读，
    // 翻过第一页（50 篇）再请求时这个数变小。阅读进度的分母要保持打开列表时的总数，
    // 只在服务端计数变大（阅读期间来了新文章）时往上调，避免出现「51 / 30」。
    val total = if (reset) pageTotal else maxOf(current.total, pageTotal)
    return MergedArticleList(merged, selected, total)
}
