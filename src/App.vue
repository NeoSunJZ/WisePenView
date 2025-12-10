<script setup>
import { RouterLink, RouterView } from 'vue-router';

import { ConfigProvider } from 'ant-design-vue';
// 1. 引入刚才创建的配置文件
import { appTheme } from './config/themeConfig';
// 2. 建议顺便引入中文包（如果你的用户主要是国内用户）
import zhCN from 'ant-design-vue/es/locale/zh_CN';
</script>

<template>
  <a-config-provider :locale="zhCN" :theme="appTheme">
    <div id="app-layout">
      <RouterView />
    </div>
  </a-config-provider>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

body {
  /* 确保整个网页背景也是白的，而不是浏览器默认色 */
  background-color: #ffffff;

  /* 强制全局继承 AntD 的字体设置 */
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue',
    Arial, sans-serif;

  /* 优化字体渲染，让深色文字在 Mac/Windows 上更清晰 */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  /* 柔和的文字颜色，对应 colorTextBase */
  color: #11181c;
}
</style>
