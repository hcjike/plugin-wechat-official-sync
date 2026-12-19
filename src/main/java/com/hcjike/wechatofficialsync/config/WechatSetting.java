package com.hcjike.wechatofficialsync.config;

import lombok.Data;

/**
 * 微信公众号同步相关的插件配置，对应 settings.yaml 中 group 为 {@value #GROUP} 的表单。
 *
 * @author hcjike
 * @since 1.0.0
 */
@Data
public class WechatSetting {

    public static final String GROUP = "wechat";

    /**
     * Halo {@code Secret} 资源中保存 AppSecret 的键名。settings.yaml 的 {@code secret} 组件通过
     * {@code requiredKeys} 声明该键，服务端据此从 Secret 中取出明文。
     */
    public static final String APP_SECRET_KEY = "appSecret";

    /** 留言设置：关闭留言。 */
    public static final String COMMENT_MODE_CLOSE = "close";

    /** 留言设置：开启留言，所有人可留言。 */
    public static final String COMMENT_MODE_ALL = "all";

    /** 留言设置：开启留言，已关注的人（粉丝）可留言。 */
    public static final String COMMENT_MODE_FANS = "fans";

    private String appId;

    /**
     * 保存 AppSecret 的 Halo {@code Secret} 资源<b>名称</b>，而非 AppSecret 明文。
     *
     * <p>AppSecret 属敏感凭据，按 Halo 规范交由 {@code Secret} 资源统一管理（由 settings.yaml 的
     * {@code secret} 组件写入），Setting/ConfigMap 中只保留该 Secret 的名称，不落任何明文。服务端
     * 通过 {@code ReactiveExtensionClient} 按名称读取 Secret 并在内存中解析出 AppSecret。</p>
     */
    private String appSecretName;

    /**
     * 微信接口基址。留空则直连官方 {@code https://api.weixin.qq.com}；无固定公网 IP 时可填自建
     * 反向代理地址（把代理服务器的固定 IP 加入微信白名单），插件会将用到的微信接口请求发往该地址。
     */
    private String baseUrl;

    /**
     * 默认封面：文章未设置封面时使用的封面图地址，可为相对路径或绝对 URL；文章自身有封面时不生效。
     */
    private String defaultCover;

    private String author;

    /**
     * 草稿的留言设置，取值 {@link #COMMENT_MODE_CLOSE} / {@link #COMMENT_MODE_ALL} /
     * {@link #COMMENT_MODE_FANS}，对应微信 draft/add 的 {@code need_open_comment} 与
     * {@code only_fans_can_comment}。
     */
    private String commentMode;

    /**
     * 已废弃：旧版「开启评论」开关。仅为兼容升级前已保存的配置（{@code true} 等价于
     * {@link #COMMENT_MODE_ALL}），新表单不再写入该字段。
     */
    private Boolean openComment;

    /**
     * 图片下载的内网白名单（多行文本，每行一个域名/IP/CIDR）。
     *
     * <p>为空时（默认）拒绝下载一切指向环回/内网/链路本地/元数据等受限地址的图片（防 SSRF）；
     * 若 Halo 部署在内网、图片也位于内网地址导致同步失败，可在此显式添加信任的目标予以放行。</p>
     */
    private String imageHostAllowlist;

    /**
     * 素材缓存的保留天数（表单为数字输入，默认 30）。
     *
     * <p>语义：<b>正数</b>＝保留天数；<b>留空、0 或负数</b>＝全部保留（永久保留，数据库会持续增长）；
     * 取值无法识别时按 30 天处理。解析规则见
     * {@code WechatCacheCleanupService#resolveRetentionDays(WechatSetting)}。</p>
     *
     * <p>保留期按记录的「最近一次使用时间」计算：某张图只要还会被同步命中，计时就会刷新，
     * 不会被清理任务误删；因此清理掉的都是确实已经不再使用的缓存。</p>
     */
    private String cacheRetentionDays;

    /**
     * 重复同步时是否更新上次写入的草稿（表单为开关，<b>默认开启</b>）。
     *
     * <p><b>开启</b>：同一篇文章再次同步时，先校验上次写入的那份草稿是否还在——在则更新它
     * （{@code draft/update}，草稿 media_id 不变），不在（或校验给不出结论）则新建
     * （{@code draft/add}），避免草稿箱里堆出一堆重复草稿。</p>
     *
     * <p><b>关闭</b>：不做任何校验，每次同步都新建一份草稿（与旧版本行为一致）。</p>
     *
     * <p>判定逻辑见 {@code WechatSyncService#saveDraft}。</p>
     */
    private boolean updateExistingDraft = true;
}

