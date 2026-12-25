import { beforeEach, describe, expect, it, vi } from 'vitest'

const { confirmBatchSyncToWechat, confirmSyncToWechat } = vi.hoisted(() => ({
  confirmBatchSyncToWechat: vi.fn(),
  confirmSyncToWechat: vi.fn(),
}))

vi.mock('@halo-dev/ui-shared', () => ({
  definePlugin: (config: unknown) => config,
}))

vi.mock('@halo-dev/components', () => ({
  VButton: {},
  VDropdownItem: {},
}))

vi.mock('./utils/syncToWechat', () => ({
  confirmSyncToWechat,
}))

vi.mock('./utils/batchSyncToWechat', () => ({
  confirmBatchSyncToWechat,
}))

vi.mock('./components/SyncStatusField.vue', () => ({
  default: {},
}))

import plugin from './index'
import { refreshLocale } from './i18n'

describe('插件扩展点', () => {
  beforeEach(() => {
    document.cookie = 'language=zh-CN; path=/'
    refreshLocale()
  })

  it('文章批量操作扩展点注册同步操作并复用同步权限', () => {
    const context = {
      items: [{ post: { metadata: { name: 'post-a' } } }],
      refresh: vi.fn(),
      clearSelection: vi.fn(),
    }
    const provider = (
      plugin as {
        extensionPoints: Record<
          string,
          (ctx: typeof context) => { label?: string; permissions?: string[]; action?: () => void }[]
        >
      }
    ).extensionPoints['post:list:batch-operation:create']
    expect(provider).toBeTypeOf('function')

    const items = provider!(context)

    expect(items).toHaveLength(1)
    expect(items[0]?.label).toBe('同步到微信公众号')
    expect(items[0]?.permissions).toEqual(['plugin:plugin-wechat-official-sync:post:sync'])
    items[0]?.action?.()
    expect(confirmBatchSyncToWechat).toHaveBeenCalledWith(context.items, {
      refresh: context.refresh,
      clearSelection: context.clearSelection,
    })
  })
})
