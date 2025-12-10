<script setup>
import { ref } from 'vue';
import { applyReactInVue } from 'veaury';
// 引入刚才写的 React 组件
import ReactEditorRaw from './components/Editor/ReactEditor.jsx';

// 👑 核心转换：把 React 组件变成 Vue 组件
const BlockNoteEditor = applyReactInVue(ReactEditorRaw);

const docContent = ref(null);

// 这是 Vue 的方法，响应 React 的回调
const handleEditorChange = (newDoc) => {
  console.log('Vue 收到了来自 React 的数据:', newDoc);
  docContent.value = newDoc;
};

// 模拟初始数据
const initData = JSON.stringify([
  { type: "heading", content: "Hello from Veaury!" },
  { type: "paragraph", content: "React component inside Vue." }
]);
</script>

<template>
  <div class="document-page">
    <div class="header">
      <h1>我的文档系统 (Vue Host)</h1>
      <p>当前块数量: {{ docContent ? docContent.length : 0 }}</p>
    </div>

    <div class="editor-container">
      <BlockNoteEditor 
        :initialContent="initData" 
        :onContentChange="handleEditorChange"
      />
    </div>
  </div>
</template>

<style scoped>
.editor-container {
  border: 1px solid #ddd;
  min-height: 500px;
  border-radius: 8px;
  overflow: hidden;
}
</style>