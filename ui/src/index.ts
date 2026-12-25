import { VButton, VDropdownItem } from '@halo-dev/components'
import type { BatchOperationItem, OperationItem } from '@halo-dev/ui-shared'
import { definePlugin } from '@halo-dev/ui-shared'
import type { ListedPost } from '@halo-dev/api-client'
import { markRaw } from 'vue'
import SyncStatusField from './components/SyncStatusField.vue'
import { t } from './i18n'
import { confirmBatchSyncToWechat } from './utils/batchSyncToWechat'
import { confirmSyncToWechat } from './utils/syncToWechat'

const SYNC_UI_PERMISSION = 'plugin:plugin-wechat-official-sync:post:sync'

export default definePlugin({
  extensionPoints: {
    // 文章行操作菜单：同步到公众号
    'post:list-item:operation:create': (post): OperationItem<ListedPost>[] => {
      return [
        {
          priority: 21,
          component: markRaw(VDropdownItem),
          label: t('action.sync'),
          // 需拥有角色模板「发布到微信公众号」的 UI 权限才展示（超管默认拥有）
          permissions: [SYNC_UI_PERMISSION],
          action: (item) => confirmSyncToWechat(item ?? post.value),
        },
      ]
    },
    // 文章列表批量操作：Halo 2.28 新增，勾选多篇文章后批量提交同步任务
    'post:list:batch-operation:create': ({ items, refresh, clearSelection }): BatchOperationItem<ListedPost>[] => {
      return [
        {
          priority: 21,
          component: markRaw(VButton),
          label: t('action.batchSync'),
          props: {
            variant: 'ghost',
          },
          permissions: [SYNC_UI_PERMISSION],
          action: () => confirmBatchSyncToWechat(items, { refresh, clearSelection }),
        },
      ]
    },
    // 文章列表状态列：展示每篇文章最近一次同步结果（成功/失败/同步中）
    // 字段按 priority 升序排列，Halo 预置的 end 字段最大为 50
    'post:list-item:field:create': (post) => {
      return [
        {
          priority: 30,
          position: 'end',
          component: markRaw(SyncStatusField),
          props: {
            post: post.value,
          },
          hidden: false,
        },
      ]
    },
  },
})
