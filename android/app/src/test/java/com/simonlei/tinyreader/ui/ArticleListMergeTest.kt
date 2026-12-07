package com.simonlei.tinyreader.ui

import com.simonlei.tinyreader.data.Article
import org.junit.Assert.assertEquals
import org.junit.Test

/**
 * 阅读页左上角是「当前位置 / 总数」。
 * 未读列表每页 50 篇，翻过第一页后再请求时，服务端 total 是「此刻还没读的篇数」，
 * 不能拿它覆盖打开列表时的总数。
 */
class ArticleListMergeTest {

    @Test
    fun appendPageDoesNotShrinkTotalAfterTheFirstFifty() {
        val opened = mergeArticlePage(
            current = ArticleListSnapshot(emptyList(), selectedId = null, total = 0),
            pageItems = articles(1, 50),
            pageTotal = 120,
            reset = true,
        )
        assertEquals(120, opened.total)
        assertEquals(50, opened.articles.size)

        // 读过前 50 篇后它们已被标已读，服务端再数未读只剩 70，但列表里原来的 120 篇还在。
        val next = mergeArticlePage(
            current = ArticleListSnapshot(opened.articles, selectedId = 51, total = opened.total),
            pageItems = articles(51, 100),
            pageTotal = 70,
            reset = false,
        )
        assertEquals(100, next.articles.size)
        assertEquals(120, next.total)
        assertEquals(51L, next.selectedId)
    }

    @Test
    fun appendPageRaisesTotalWhenTheServerCountGrows() {
        val opened = mergeArticlePage(
            current = ArticleListSnapshot(emptyList(), null, 0),
            pageItems = articles(1, 50),
            pageTotal = 80,
            reset = true,
        )
        val next = mergeArticlePage(
            current = ArticleListSnapshot(opened.articles, 50, opened.total),
            pageItems = articles(51, 80),
            pageTotal = 90,
            reset = false,
        )
        assertEquals(90, next.total)
        assertEquals(80, next.articles.size)
    }

    @Test
    fun resetReplacesTheListAndUsesTheNewTotal() {
        val merged = mergeArticlePage(
            current = ArticleListSnapshot(articles(1, 3), selectedId = 2, total = 120),
            pageItems = articles(9, 10),
            pageTotal = 40,
            reset = true,
        )
        assertEquals(listOf(9L, 10L), merged.articles.map { it.id })
        assertEquals(9L, merged.selectedId)
        assertEquals(40, merged.total)
    }

    @Test
    fun resetKeepsSelectionWhenTheArticleIsStillThere() {
        val merged = mergeArticlePage(
            current = ArticleListSnapshot(articles(3, 4), selectedId = 4, total = 10),
            pageItems = articles(4, 5),
            pageTotal = 8,
            reset = true,
        )
        assertEquals(4L, merged.selectedId)
        assertEquals(8, merged.total)
    }

    @Test
    fun appendSkipsArticlesAlreadyLoaded() {
        val merged = mergeArticlePage(
            current = ArticleListSnapshot(articles(1, 2), selectedId = 2, total = 10),
            pageItems = listOf(article(2), article(3)),
            pageTotal = 10,
            reset = false,
        )
        assertEquals(listOf(1L, 2L, 3L), merged.articles.map { it.id })
        assertEquals(2L, merged.selectedId)
    }

    private fun articles(from: Long, to: Long) = (from..to).map { article(it) }

    private fun article(id: Long) = Article(id = id, title = "t$id")
}
