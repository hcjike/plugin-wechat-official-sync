<script setup lang="ts">
import type { ListedPost } from '@halo-dev/api-client'
import { VEntityField, VTooltipComponent } from '@halo-dev/components'
import { computed, onMounted } from 'vue'
import IconWechatFill from '~icons/ri/wechat-fill'
import { loadRecords, useSyncRecords } from '../api/syncStatus'
import { locale, t } from '../i18n'

const props = defineProps<{
  post: ListedPost
}>()

const records = useSyncRecords()

onMounted(() => {
  loadRecords()
})

const postName = computed(() => props.post?.post?.metadata?.name || '')
const record = computed(() => (postName.value ? records.value[postName.value] : undefined))

const statusText = computed(() => {
  switch (record.value?.status) {
    case 'SUCCESS':
      return t('status.success')
    case 'FAILED':
      return t('status.failed')
    default:
      return t('status.syncing')
  }
})

function formatTime(iso?: string): string {
  if (!iso) {
    return ''
  }
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? iso : date.toLocaleString(locale.value)
}
</script>

<template>
  <VEntityField v-if="record">
    <template #description>
      <!-- 使用 Halo 2.28 的 VTooltipComponent，气泡内容由模板渲染并挂载到 body，不受列表裁剪 -->
      <VTooltipComponent placement="top" :delay="200">
        <span
          class="sync-status"
          :data-status="record.status"
          role="img"
          :aria-label="statusText"
        >
          <IconWechatFill class="sync-status__logo" />
        </span>
        <template #popper>
          <div class="sync-status__tooltip">
            <strong>{{ statusText }}</strong>
            <template v-if="record.message">
              <br />
              {{ record.message }}
            </template>
            <template v-if="record.time">
              <br />
              {{ t('status.time', { time: formatTime(record.time) }) }}
            </template>
          </div>
        </template>
      </VTooltipComponent>
    </template>
  </VEntityField>
</template>

<style scoped>
@layer halo-plugins.plugin-wechat-official-sync {
  /* 仅保留微信 Logo 底图，颜色区分状态：绿色=成功、红色=失败、橙色=同步中 */
  .sync-status {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #f59e0b;
    cursor: default;
  }

  .sync-status[data-status='SUCCESS'] {
    color: #07c160;
  }

  .sync-status[data-status='FAILED'] {
    color: #ef4444;
  }

  .sync-status__logo {
    display: block;
    font-size: 18px;
  }

  .sync-status__tooltip {
    max-width: 16rem;
    line-height: 1.6;
    text-align: left;
  }
}
</style>
