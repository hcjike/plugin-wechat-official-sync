import type { ListedPost } from '@halo-dev/api-client'
import { Dialog, Toast } from '@halo-dev/components'
import { t } from '../i18n'
import {
  fetchRenderedContent,
  fetchValidationErrors,
  serverErrorMessage,
  submitSync,
} from './syncToWechat'

/** 批量同步中被跳过的一篇文章及其原因。 */
export interface BatchSyncSkipped {
  postName: string
  title: string
  reason: string
}

/** 批量同步的提交结果：已提交同步任务的文章与被跳过的文章。 */
export interface BatchSyncResult {
  accepted: { postName: string; title: string }[]
  skipped: BatchSyncSkipped[]
}

/** 批量同步完成后的列表联动动作。 */
export interface BatchSyncListHooks {
  refresh: () => void | Promise<unknown>
  clearSelection: () => void
}

/** 文章标题：缺失时用占位文案，只用于提示与结果汇总。 */
function titleOf(post: ListedPost): string {
  return post?.post?.spec?.title || t('common.untitledPost')
}

/**
 * 逐篇执行与单篇同步一致的预检、取正文和提交：一篇文章失败只记录跳过原因，
 * 不影响其余文章继续提交。逐篇顺序提交，避免同时向站点与微信侧发出大量请求。
 */
export async function batchSyncPosts(posts: readonly ListedPost[]): Promise<BatchSyncResult> {
  const result: BatchSyncResult = { accepted: [], skipped: [] }
  for (const post of posts) {
    const postName = post?.post?.metadata?.name || ''
    const title = titleOf(post)
    if (!postName) {
      result.skipped.push({ postName, title, reason: t('sync.missingPost') })
      continue
    }
    const errors = await fetchValidationErrors(post)
    if (errors.length > 0) {
      result.skipped.push({ postName, title, reason: errors.join(t('common.errorSeparator')) })
      continue
    }
    try {
      const content = await fetchRenderedContent(post)
      await submitSync(post, content)
      result.accepted.push({ postName, title })
    } catch (error) {
      result.skipped.push({
        postName,
        title,
        reason: serverErrorMessage(error) || t('sync.failed'),
      })
    }
  }
  return result
}

/**
 * 批量同步入口：先通过 Halo 确认对话框说明批量同步不会逐篇打开预览，
 * 确认后逐篇提交并汇总提示；有文章成功提交时清空选择并刷新列表。
 */
export function confirmBatchSyncToWechat(
  posts: readonly ListedPost[],
  hooks: BatchSyncListHooks,
) {
  if (posts.length === 0) {
    Toast.error(t('batch.noSelection'))
    return
  }
  Dialog.warning({
    title: t('batch.confirmTitle'),
    description: t('batch.confirmDescription', { count: posts.length }),
    confirmText: t('batch.confirmOk'),
    cancelText: t('common.cancel'),
    onConfirm: async () => {
      const result = await batchSyncPosts(posts)
      if (result.accepted.length > 0) {
        Toast.success(
          result.skipped.length > 0
            ? t('batch.submittedWithSkipped', {
                accepted: result.accepted.length,
                skipped: result.skipped.length,
              })
            : t('batch.submitted', { count: result.accepted.length }),
        )
        hooks.clearSelection()
        await hooks.refresh()
      }
      if (result.skipped.length > 0) {
        const details = result.skipped
          .slice(0, 3)
          .map((item) => t('batch.skipDetail', { title: item.title, reason: item.reason }))
          .join(t('common.errorSeparator'))
        const suffix =
          result.skipped.length > 3
            ? t('batch.skippedMore', { count: result.skipped.length })
            : ''
        const notify = result.accepted.length > 0 ? Toast.warning : Toast.error
        notify(
          t('batch.skippedSummary', {
            count: result.skipped.length,
            details: `${details}${suffix}`,
          }),
        )
      }
    },
  })
}
