import type { ListedPost } from '@halo-dev/api-client'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { refreshLocale } from '../i18n'

const {
  fetchValidationErrors,
  fetchRenderedContent,
  submitSync,
  serverErrorMessage,
  toastSuccess,
  toastWarning,
  toastError,
  dialogWarning,
} = vi.hoisted(() => ({
  fetchValidationErrors: vi.fn(),
  fetchRenderedContent: vi.fn(),
  submitSync: vi.fn(),
  serverErrorMessage: vi.fn(),
  toastSuccess: vi.fn(),
  toastWarning: vi.fn(),
  toastError: vi.fn(),
  dialogWarning: vi.fn(),
}))

vi.mock('@halo-dev/components', () => ({
  Dialog: { warning: dialogWarning },
  Toast: { success: toastSuccess, warning: toastWarning, error: toastError },
}))

vi.mock('./syncToWechat', () => ({
  fetchValidationErrors,
  fetchRenderedContent,
  submitSync,
  serverErrorMessage,
}))

import { batchSyncPosts, confirmBatchSyncToWechat } from './batchSyncToWechat'

/** 构造最小 ListedPost，只填批量同步用到的字段。 */
function postOf(name: string, title: string): ListedPost {
  return {
    post: {
      metadata: { name },
      spec: { title },
    },
  } as ListedPost
}

describe('batchSyncToWechat', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    document.cookie = 'language=zh-CN; path=/'
    refreshLocale()
    fetchValidationErrors.mockResolvedValue([])
    fetchRenderedContent.mockResolvedValue('<p>正文</p>')
    submitSync.mockResolvedValue(undefined)
    serverErrorMessage.mockReturnValue('')
  })

  it('逐篇预检、取正文并提交，全部成功时记入 accepted', async () => {
    const posts = [postOf('post-a', '文章 A'), postOf('post-b', '文章 B')]

    const result = await batchSyncPosts(posts)

    expect(result.accepted).toEqual([
      { postName: 'post-a', title: '文章 A' },
      { postName: 'post-b', title: '文章 B' },
    ])
    expect(result.skipped).toEqual([])
    expect(submitSync).toHaveBeenCalledTimes(2)
    expect(submitSync).toHaveBeenNthCalledWith(1, posts[0], '<p>正文</p>')
    expect(submitSync).toHaveBeenNthCalledWith(2, posts[1], '<p>正文</p>')
  })

  it('预检失败与提交异常都记入 skipped，不影响其余文章', async () => {
    const posts = [postOf('post-a', '文章 A'), postOf('post-b', '文章 B'), postOf('post-c', '文章 C')]
    fetchValidationErrors
      .mockResolvedValueOnce(['该文章正在同步中，请等待完成后再试'])
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([])
    submitSync
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error('failed'))
    serverErrorMessage.mockReturnValueOnce('请先配置公众号')

    const result = await batchSyncPosts(posts)

    expect(result.accepted).toEqual([{ postName: 'post-b', title: '文章 B' }])
    expect(result.skipped).toEqual([
      { postName: 'post-a', title: '文章 A', reason: '该文章正在同步中，请等待完成后再试' },
      { postName: 'post-c', title: '文章 C', reason: '请先配置公众号' },
    ])
  })

  it('缺少文章 name 时跳过并给出原因', async () => {
    const result = await batchSyncPosts([postOf('', '无效文章')])

    expect(result.accepted).toEqual([])
    expect(result.skipped[0]?.reason).toContain('无法获取文章信息')
    expect(submitSync).not.toHaveBeenCalled()
  })

  it('确认后执行批量提交，有成功项时清空选择并刷新列表', async () => {
    const posts = [postOf('post-a', '文章 A')]
    const refresh = vi.fn()
    const clearSelection = vi.fn()

    confirmBatchSyncToWechat(posts, { refresh, clearSelection })

    expect(dialogWarning).toHaveBeenCalledTimes(1)
    const options = dialogWarning.mock.calls[0]?.[0]
    expect(options.title).toBe('批量同步到微信公众号')
    expect(options.description).toContain('不会逐篇打开预览')

    await options.onConfirm()

    expect(toastSuccess).toHaveBeenCalledTimes(1)
    expect(clearSelection).toHaveBeenCalledTimes(1)
    expect(refresh).toHaveBeenCalledTimes(1)
  })

  it('全部被跳过时提示错误且不清空选择', async () => {
    const posts = [postOf('post-a', '文章 A')]
    const refresh = vi.fn()
    const clearSelection = vi.fn()
    fetchValidationErrors.mockResolvedValue(['缺少封面图'])

    confirmBatchSyncToWechat(posts, { refresh, clearSelection })
    const options = dialogWarning.mock.calls[0]?.[0]
    await options.onConfirm()

    expect(toastSuccess).not.toHaveBeenCalled()
    expect(toastError).toHaveBeenCalledWith(expect.stringContaining('缺少封面图'))
    expect(clearSelection).not.toHaveBeenCalled()
    expect(refresh).not.toHaveBeenCalled()
  })
})
