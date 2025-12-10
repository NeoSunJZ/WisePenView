<template>
  <a-layout style="min-height: 100vh">
    <GlobalSider />

    <a-layout class="center-layout">
      <a-layout-content class="center-content">
        <a-button v-if="isAiCollapsed" type="text" class="ai-trigger-btn" @click="toggleAiPanel">
          AI 助手
        </a-button>
        <FileManager />
         <!-- <DocumentPage/> -->
      </a-layout-content>
    </a-layout>

    <AiSider v-model:collapsed="isAiCollapsed" />
  </a-layout>
</template>
<script setup>
import { ref } from 'vue';
import { theme } from 'ant-design-vue';

// 引入拆分后的组件
import GlobalSider from './GlobalSider.vue';
import AiSider from './AiSider.vue';
import FileManager from './FileManager.vue'; // 引入新组件
import DocumentPage from './DocumentPage.vue'; // 引入新组件

const { useToken } = theme;
const { token } = useToken();

// 状态：控制 AI 面板是否折叠
// false = 展开 (显示), true = 折叠 (隐藏)
const isAiCollapsed = ref(false);

const toggleAiPanel = () => {
  isAiCollapsed.value = !isAiCollapsed.value;
};
</script>
