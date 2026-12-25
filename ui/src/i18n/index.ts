import { ref } from 'vue'

/** Halo Console 支持的四种界面语言。 */
export const SUPPORTED_LOCALES = ['en', 'es', 'zh-CN', 'zh-TW'] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]

const zhCN = {
  'common.cancel': '取消',
  'common.notSet': '未设置',
  'common.untitled': '（无标题）',
  'common.untitledPost': '无标题文章',
  'common.errorSeparator': '；',
  'common.fieldSeparator': '、',
  'action.sync': '同步到微信公众号',
  'action.batchSync': '同步到微信公众号',
  'sync.missingPost': '无法获取文章信息，请刷新页面后重试',
  'sync.submitted': '同步任务已提交，请稍后前往公众号草稿箱查看',
  'sync.submittedPending': '同步任务已提交，正在处理…',
  'sync.failed': '提交同步任务失败，请检查插件配置或服务端日志',
  'batch.noSelection': '请先选择要同步的文章',
  'batch.confirmTitle': '批量同步到微信公众号',
  'batch.confirmDescription':
    '将同步选中的 {count} 篇文章到微信公众号草稿箱。批量同步不会逐篇打开预览，提交前仍会逐篇预检，正在同步中的文章会被跳过；提交后可在文章列表状态列查看同步结果。',
  'batch.confirmOk': '开始同步',
  'batch.submitted': '已提交 {count} 篇文章的同步任务',
  'batch.submittedWithSkipped': '已提交 {accepted} 篇文章的同步任务，另有 {skipped} 篇被跳过',
  'batch.skippedSummary': '有 {count} 篇文章未提交：{details}',
  'batch.skippedMore': ' 等 {count} 篇',
  'batch.skipDetail': '《{title}》{reason}',
  'status.success': '微信公众号同步成功',
  'status.failed': '微信公众号同步失败',
  'status.syncing': '微信公众号同步中',
  'status.time': '时间：{time}',
  'preview.ariaLabel': '同步预览',
  'preview.title': '同步预览',
  'preview.loading': '正在生成预览…',
  'preview.loadError': '预览生成失败，可重试；也可直接确认同步',
  'preview.retry': '重新加载',
  'preview.truncated': '已截断',
  'preview.truncationHint':
    '{field}超过微信 {limit} 字上限，超出部分已自动截断，预览中显示的即最终写入草稿的内容',
  'preview.field.title': '标题',
  'preview.field.author': '作者',
  'preview.field.digest': '摘要',
  'preview.field.sourceUrl': '原文链接',
  'preview.field.comment': '留言',
  'preview.commentAll': '开启 · 所有人可留言',
  'preview.commentFans': '开启 · 仅关注的人可留言',
  'preview.commentClose': '关闭',
  'preview.sourceUrlMissing': '未生成（文章缺少路由或站点未配置「外部访问地址」）',
  'preview.limitTruncated': '已按微信长度上限自动截断：{fields}',
  'preview.limitOk': '{fields}均在微信长度限制内',
  'preview.limitNone': '暂无可检查的字段',
  'preview.hint': '提交后正文图片将自动转存到微信素材库',
  'preview.copy': '复制正文',
  'preview.copyTitle':
    '复制美化后的正文（保留行内样式），可粘贴到公众号编辑器手动排版；正文图片仍是原图地址、封面不在复制内容里，微信通常不会自动转存，图片与封面需自行上传处理',
  'preview.confirm': '确认同步',
  'preview.copied': '已复制正文，可直接粘贴到公众号编辑器',
  'preview.copyFailed': '复制失败，请在预览中手动选择正文后复制',
} as const

export type MessageKey = keyof typeof zhCN

const en: Record<MessageKey, string> = {
  'common.cancel': 'Cancel',
  'common.notSet': 'Not set',
  'common.untitled': '(Untitled)',
  'common.untitledPost': 'Untitled post',
  'common.errorSeparator': '; ',
  'common.fieldSeparator': ', ',
  'action.sync': 'Sync to WeChat Official Account',
  'action.batchSync': 'Sync to WeChat Official Account',
  'sync.missingPost': 'Unable to get post information. Please refresh the page and try again',
  'sync.submitted': 'Sync task submitted. Check the Official Account drafts later',
  'sync.submittedPending': 'Sync task submitted, processing…',
  'sync.failed': 'Failed to submit the sync task. Check the plugin settings or server logs',
  'batch.noSelection': 'Select posts to sync first',
  'batch.confirmTitle': 'Batch sync to WeChat Official Account',
  'batch.confirmDescription':
    'Sync the selected posts ({count}) to WeChat Official Account drafts. Batch sync does not open a preview for each post, but each post is still validated before submission; posts already syncing will be skipped. Check the sync status column in the post list for results.',
  'batch.confirmOk': 'Start sync',
  'batch.submitted': 'Sync tasks submitted: {count}',
  'batch.submittedWithSkipped': 'Sync tasks submitted: {accepted}; skipped: {skipped}',
  'batch.skippedSummary': 'Not submitted ({count}): {details}',
  'batch.skippedMore': ', {count} in total',
  'batch.skipDetail': '"{title}": {reason}',
  'status.success': 'Synced to WeChat Official Account',
  'status.failed': 'Failed to sync to WeChat Official Account',
  'status.syncing': 'Syncing to WeChat Official Account',
  'status.time': 'Time: {time}',
  'preview.ariaLabel': 'Sync preview',
  'preview.title': 'Sync preview',
  'preview.loading': 'Generating preview…',
  'preview.loadError': 'Failed to generate preview. You can retry or confirm sync directly.',
  'preview.retry': 'Reload',
  'preview.truncated': 'Truncated',
  'preview.truncationHint':
    '{field} exceeds the WeChat {limit}-character limit; the excess was truncated automatically. The preview shows the final content saved to the draft.',
  'preview.field.title': 'Title',
  'preview.field.author': 'Author',
  'preview.field.digest': 'Digest',
  'preview.field.sourceUrl': 'Original link',
  'preview.field.comment': 'Comments',
  'preview.commentAll': 'On · Anyone can comment',
  'preview.commentFans': 'On · Followers only',
  'preview.commentClose': 'Off',
  'preview.sourceUrlMissing':
    'Not generated (the post has no route or the site external access URL is not configured)',
  'preview.limitTruncated': 'Automatically truncated to WeChat length limits: {fields}',
  'preview.limitOk': 'Within WeChat length limits: {fields}',
  'preview.limitNone': 'No fields to check',
  'preview.hint': 'Images in the content will be automatically uploaded to WeChat media library after submission',
  'preview.copy': 'Copy content',
  'preview.copyTitle':
    'Copy the formatted content with inline styles intact for manual pasting into the Official Account editor. Image URLs remain the original ones and the cover is not included; WeChat usually will not upload them automatically, so upload images and cover manually.',
  'preview.confirm': 'Confirm sync',
  'preview.copied': 'Content copied. You can paste it directly into the Official Account editor.',
  'preview.copyFailed': 'Copy failed. Select the content in the preview and copy it manually.',
}

const es: Record<MessageKey, string> = {
  'common.cancel': 'Cancelar',
  'common.notSet': 'No configurado',
  'common.untitled': '(Sin título)',
  'common.untitledPost': 'Artículo sin título',
  'common.errorSeparator': '; ',
  'common.fieldSeparator': ', ',
  'action.sync': 'Sincronizar con la cuenta oficial de WeChat',
  'action.batchSync': 'Sincronizar con la cuenta oficial de WeChat',
  'sync.missingPost': 'No se pudo obtener la información del artículo. Actualiza la página e inténtalo de nuevo',
  'sync.submitted': 'Tarea de sincronización enviada. Revisa más tarde los borradores de la cuenta oficial',
  'sync.submittedPending': 'Tarea de sincronización enviada, procesando…',
  'sync.failed': 'Error al enviar la tarea de sincronización. Revisa la configuración del plugin o los registros del servidor',
  'batch.noSelection': 'Selecciona primero los artículos que quieres sincronizar',
  'batch.confirmTitle': 'Sincronización masiva con la cuenta oficial de WeChat',
  'batch.confirmDescription':
    'Se sincronizarán los artículos seleccionados ({count}) con los borradores de la cuenta oficial de WeChat. La sincronización masiva no abre una vista previa por artículo, pero cada artículo se valida antes de enviarse; los artículos que ya se están sincronizando se omitirán. Consulta la columna de estado en la lista de artículos para ver los resultados.',
  'batch.confirmOk': 'Iniciar sincronización',
  'batch.submitted': 'Tareas de sincronización enviadas: {count}',
  'batch.submittedWithSkipped': 'Tareas de sincronización enviadas: {accepted}; omitidas: {skipped}',
  'batch.skippedSummary': 'No enviados ({count}): {details}',
  'batch.skippedMore': ', {count} en total',
  'batch.skipDetail': '«{title}»: {reason}',
  'status.success': 'Sincronizado con la cuenta oficial de WeChat',
  'status.failed': 'Error al sincronizar con la cuenta oficial de WeChat',
  'status.syncing': 'Sincronizando con la cuenta oficial de WeChat',
  'status.time': 'Hora: {time}',
  'preview.ariaLabel': 'Vista previa de sincronización',
  'preview.title': 'Vista previa de sincronización',
  'preview.loading': 'Generando vista previa…',
  'preview.loadError': 'No se pudo generar la vista previa. Puedes reintentar o confirmar la sincronización directamente.',
  'preview.retry': 'Recargar',
  'preview.truncated': 'Truncado',
  'preview.truncationHint':
    '{field} supera el límite de {limit} caracteres de WeChat; el exceso se truncó automáticamente. La vista previa muestra el contenido final que se guardará en el borrador.',
  'preview.field.title': 'Título',
  'preview.field.author': 'Autor',
  'preview.field.digest': 'Resumen',
  'preview.field.sourceUrl': 'Enlace original',
  'preview.field.comment': 'Comentarios',
  'preview.commentAll': 'Activado · Todos pueden comentar',
  'preview.commentFans': 'Activado · Solo seguidores pueden comentar',
  'preview.commentClose': 'Desactivado',
  'preview.sourceUrlMissing':
    'No generado (el artículo no tiene ruta o la URL de acceso externo del sitio no está configurada)',
  'preview.limitTruncated': 'Truncado automáticamente según los límites de longitud de WeChat: {fields}',
  'preview.limitOk': 'Dentro de los límites de longitud de WeChat: {fields}',
  'preview.limitNone': 'No hay campos para comprobar',
  'preview.hint': 'Las imágenes del contenido se subirán automáticamente a la biblioteca de materiales de WeChat al enviar',
  'preview.copy': 'Copiar contenido',
  'preview.copyTitle':
    'Copia el contenido con formato y estilos en línea para pegarlo manualmente en el editor de la cuenta oficial. Las imágenes mantienen sus URL originales y la portada no se incluye; WeChat normalmente no las subirá automáticamente, así que sube manualmente las imágenes y la portada.',
  'preview.confirm': 'Confirmar sincronización',
  'preview.copied': 'Contenido copiado. Puedes pegarlo directamente en el editor de la cuenta oficial.',
  'preview.copyFailed': 'Error al copiar. Selecciona el contenido en la vista previa y cópialo manualmente.',
}

const zhTW: Record<MessageKey, string> = {
  'common.cancel': '取消',
  'common.notSet': '未設定',
  'common.untitled': '（無標題）',
  'common.untitledPost': '無標題文章',
  'common.errorSeparator': '；',
  'common.fieldSeparator': '、',
  'action.sync': '同步到微信公眾號',
  'action.batchSync': '同步到微信公眾號',
  'sync.missingPost': '無法取得文章資訊，請重新整理頁面後重試',
  'sync.submitted': '同步任務已提交，請稍後前往公眾號草稿匣查看',
  'sync.submittedPending': '同步任務已提交，正在處理…',
  'sync.failed': '提交同步任務失敗，請檢查外掛設定或伺服器日誌',
  'batch.noSelection': '請先選擇要同步的文章',
  'batch.confirmTitle': '批次同步到微信公眾號',
  'batch.confirmDescription':
    '將同步選取的 {count} 篇文章到微信公眾號草稿匣。批次同步不會逐篇開啟預覽，送出前仍會逐篇預檢，正在同步中的文章會被略過；送出後可在文章列表狀態欄查看同步結果。',
  'batch.confirmOk': '開始同步',
  'batch.submitted': '已提交 {count} 篇文章的同步任務',
  'batch.submittedWithSkipped': '已提交 {accepted} 篇文章的同步任務，另有 {skipped} 篇被略過',
  'batch.skippedSummary': '有 {count} 篇文章未提交：{details}',
  'batch.skippedMore': ' 等 {count} 篇',
  'batch.skipDetail': '《{title}》{reason}',
  'status.success': '微信公眾號同步成功',
  'status.failed': '微信公眾號同步失敗',
  'status.syncing': '微信公眾號同步中',
  'status.time': '時間：{time}',
  'preview.ariaLabel': '同步預覽',
  'preview.title': '同步預覽',
  'preview.loading': '正在產生預覽…',
  'preview.loadError': '預覽產生失敗，可重試；也可直接確認同步',
  'preview.retry': '重新載入',
  'preview.truncated': '已截斷',
  'preview.truncationHint':
    '{field}超過微信 {limit} 字上限，超出部分已自動截斷，預覽中顯示的即最終寫入草稿的內容',
  'preview.field.title': '標題',
  'preview.field.author': '作者',
  'preview.field.digest': '摘要',
  'preview.field.sourceUrl': '原文連結',
  'preview.field.comment': '留言',
  'preview.commentAll': '開啟 · 所有人可留言',
  'preview.commentFans': '開啟 · 僅追蹤者可留言',
  'preview.commentClose': '關閉',
  'preview.sourceUrlMissing': '未產生（文章缺少路由或網站未設定「外部存取位址」）',
  'preview.limitTruncated': '已依微信長度上限自動截斷：{fields}',
  'preview.limitOk': '{fields}均在微信長度限制內',
  'preview.limitNone': '暫無可檢查的欄位',
  'preview.hint': '送出後正文圖片將自動轉存到微信素材庫',
  'preview.copy': '複製正文',
  'preview.copyTitle':
    '複製美化後的正文（保留行內樣式），可貼到公眾號編輯器手動排版；正文圖片仍是原圖網址、封面不在複製內容裡，微信通常不會自動轉存，圖片與封面需自行上傳處理',
  'preview.confirm': '確認同步',
  'preview.copied': '已複製正文，可直接貼到公眾號編輯器',
  'preview.copyFailed': '複製失敗，請在預覽中手動選取正文後複製',
}

export const dictionaries: Record<Locale, Record<MessageKey, string>> = {
  en,
  es,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
}

/** 把语言标识归一化为 Halo Console 支持的四种语言之一，未知语言回退简体中文。 */
export function normalizeLocale(raw?: string | null): Locale {
  const value = (raw || '').trim().toLowerCase().replace(/_/g, '-')
  if (!value) {
    return 'zh-CN'
  }
  if (value === 'zh-cn' || value === 'zh' || value === 'zh-hans') {
    return 'zh-CN'
  }
  if (
    value === 'zh-tw' ||
    value === 'zh-hant' ||
    value === 'zh-hk' ||
    value === 'zh-mo'
  ) {
    return 'zh-TW'
  }
  if (value === 'es' || value.startsWith('es-')) {
    return 'es'
  }
  if (value === 'en' || value.startsWith('en-')) {
    return 'en'
  }
  return 'zh-CN'
}

function readCookie(name: string): string {
  if (typeof document === 'undefined') {
    return ''
  }
  for (const part of document.cookie.split(';')) {
    const separator = part.indexOf('=')
    if (separator < 0) {
      continue
    }
    if (part.slice(0, separator).trim() === name) {
      const value = part.slice(separator + 1).trim()
      try {
        return decodeURIComponent(value)
      } catch {
        return value
      }
    }
  }
  return ''
}

/** 与 Halo Console 一致：优先读取 language Cookie，其次读取浏览器语言。 */
export function resolveLocale(): Locale {
  const fromCookie = readCookie('language')
  if (fromCookie) {
    return normalizeLocale(fromCookie)
  }
  if (typeof navigator !== 'undefined' && navigator.language) {
    return normalizeLocale(navigator.language)
  }
  return 'zh-CN'
}

/** 当前界面语言；模板和 computed 读取后会在语言切换时自动更新。 */
export const locale = ref<Locale>(resolveLocale())

/** 重新从 Cookie 或浏览器读取当前语言。 */
export function refreshLocale(): void {
  const next = resolveLocale()
  if (next !== locale.value) {
    locale.value = next
  }
}

export type TranslationParams = Record<string, string | number>

/** 按当前语言读取文案，并替换 {name} 形式的占位参数。 */
export function t(key: MessageKey, params?: TranslationParams): string {
  const template = dictionaries[locale.value]?.[key] ?? dictionaries['zh-CN'][key] ?? key
  if (!params) {
    return template
  }
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    params[name] !== undefined ? String(params[name]) : match,
  )
}

/**
 * Halo 切换语言时只更新 language Cookie，不会触发插件事件；
 * 通过轻量轮询并监听窗口焦点与 html lang 变化，让已打开的插件文案跟随切换。
 */
function startLocaleSync(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return
  }
  window.addEventListener('focus', refreshLocale)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      refreshLocale()
    }
  })
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(refreshLocale).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang'],
    })
  }
  window.setInterval(refreshLocale, 1000)
}

if (import.meta.env.MODE !== 'test') {
  startLocaleSync()
}
