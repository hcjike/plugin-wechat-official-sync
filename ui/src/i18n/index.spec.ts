import { afterEach, describe, expect, it } from 'vitest'
import {
  dictionaries,
  normalizeLocale,
  refreshLocale,
  SUPPORTED_LOCALES,
  t,
  type MessageKey,
} from './index'

function useLanguage(language: string) {
  document.cookie = `language=${language}; path=/`
  refreshLocale()
}

describe('i18n', () => {
  afterEach(() => {
    useLanguage('zh-CN')
  })

  it('支持 Halo 的四种界面语言并归一化浏览器语言', () => {
    expect(SUPPORTED_LOCALES).toEqual(['en', 'es', 'zh-CN', 'zh-TW'])
    expect(normalizeLocale('en-US')).toBe('en')
    expect(normalizeLocale('es-MX')).toBe('es')
    expect(normalizeLocale('zh')).toBe('zh-CN')
    expect(normalizeLocale('zh-Hans')).toBe('zh-CN')
    expect(normalizeLocale('zh-TW')).toBe('zh-TW')
    expect(normalizeLocale('zh-Hant')).toBe('zh-TW')
    expect(normalizeLocale('fr-FR')).toBe('zh-CN')
    expect(normalizeLocale('')).toBe('zh-CN')
  })

  it('四套语言文案键集合一致且无空值', () => {
    const keys = Object.keys(dictionaries['zh-CN']) as MessageKey[]
    for (const locale of SUPPORTED_LOCALES) {
      expect(Object.keys(dictionaries[locale]).sort()).toEqual([...keys].sort())
      for (const key of keys) {
        expect(dictionaries[locale][key]).toBeTruthy()
      }
    }
  })

  it('按 language Cookie 切换文案并替换占位参数', () => {
    useLanguage('en')
    expect(t('action.batchSync')).toBe('Sync to WeChat Official Account')
    expect(t('batch.submitted', { count: 3 })).toContain('3')

    useLanguage('es')
    expect(t('action.sync')).toBe('Sincronizar con la cuenta oficial de WeChat')

    useLanguage('zh-TW')
    expect(t('status.success')).toBe('微信公眾號同步成功')

    useLanguage('zh-CN')
    expect(t('action.batchSync')).toBe('同步到微信公众号')
  })

  it('未知语言回退简体中文', () => {
    useLanguage('fr-FR')
    expect(t('common.cancel')).toBe('取消')
  })
})
