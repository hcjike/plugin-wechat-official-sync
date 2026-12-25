package com.hcjike.wechatofficialsync.config;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.InputStream;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.yaml.snakeyaml.Yaml;

/**
 * {@code plugin.yaml} 与角色模板的契约验证。
 *
 * <p>最低 Halo 版本与角色描述注解都属于运行时元数据，写错不会有编译期报错，
 * 故这里把文件真解析一遍，锁定升级改造后的关键字段。</p>
 */
class PluginDescriptorYamlTest {

    private static final String PLUGIN_RESOURCE = "/plugin.yaml";
    private static final String ROLE_TEMPLATE_RESOURCE = "/extensions/role-template.yaml";

    @Test
    void pluginRequiresHalo228OrNewer() throws Exception {
        Map<String, Object> root = load(PLUGIN_RESOURCE);
        @SuppressWarnings("unchecked")
        Map<String, Object> spec = (Map<String, Object>) root.get("spec");

        assertThat(spec).containsEntry("requires", ">=2.28.0");
    }

    @Test
    void roleTemplateHasDescriptionAndUiPermissions() throws Exception {
        Map<String, Object> root = load(ROLE_TEMPLATE_RESOURCE);
        @SuppressWarnings("unchecked")
        Map<String, Object> metadata = (Map<String, Object>) root.get("metadata");
        @SuppressWarnings("unchecked")
        Map<String, Object> annotations = (Map<String, Object>) metadata.get("annotations");

        assertThat(annotations)
            .containsEntry("rbac.authorization.halo.run/module", "微信公众号同步")
            .containsEntry("rbac.authorization.halo.run/display-name", "发布到微信公众号");
        assertThat(String.valueOf(annotations.get("rbac.authorization.halo.run/ui-permissions")).trim())
            .isEqualTo("[\"plugin:plugin-wechat-official-sync:post:sync\"]");
        assertThat(String.valueOf(annotations.get("rbac.authorization.halo.run/description")))
            .isNotBlank();
    }

    @Test
    void roleTemplateCoversAllSyncEndpoints() throws Exception {
        Map<String, Object> root = load(ROLE_TEMPLATE_RESOURCE);
        @SuppressWarnings("unchecked")
        List<Map<String, Object>> rules = (List<Map<String, Object>>) root.get("rules");

        assertThat(rules)
            .extracting(rule -> List.of(rule.get("resources"), rule.get("verbs")))
            .containsExactlyInAnyOrder(
                List.of(List.of("sync"), List.of("create")),
                List.of(List.of("validate"), List.of("create")),
                List.of(List.of("preview"), List.of("create")),
                List.of(List.of("status"), List.of("list")));
    }

    private static Map<String, Object> load(String resource) throws Exception {
        try (InputStream in = PluginDescriptorYamlTest.class.getResourceAsStream(resource)) {
            assertThat(in).as("未找到资源 %s", resource).isNotNull();
            return new Yaml().load(in);
        }
    }
}
