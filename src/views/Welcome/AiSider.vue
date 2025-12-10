<script setup>
import { ref } from 'vue';
import { theme } from 'ant-design-vue';
import { 
  PlusOutlined, 
  ExpandAltOutlined, 
  CloseOutlined 
} from '@ant-design/icons-vue';

// 引入拆分后的子组件
import AiMessageList from './components/AiChat/ChatMessageList.vue';
import AiInput from './components/AiChat/ChatInput.vue';

// 双向绑定折叠状态
const collapsed = defineModel('collapsed', { type: Boolean, required: true });

const { useToken } = theme;
const { token } = useToken();

// --- 业务数据 ---
const messages = ref([]); 

// 处理新消息逻辑
const onSendMessage = (text) => {
  // 1. 存入用户消息
  messages.value.push({ 
    id: Date.now(), 
    role: 'user', 
    content: text 
  });
  
  // 2. 模拟请求后端 (此时输入框已经清空，无需父组件操心)
  setTimeout(() => {
    messages.value.push({
      id: Date.now() + 1,
      role: 'ai',
      content: `[Mock API] 我收到了你的请求: "${text}"。这里的回复逻辑在 AiSider 父组件中处理。`
    });
  }, 800);
};

// 清空/新建对话
const handleNewChat = () => {
  messages.value = [];
};

const closePanel = () => {
  collapsed.value = true;
};
</script>

<template>
  <a-layout-sider
    v-model:collapsed="collapsed"
    collapsible
    :collapsedWidth="0"
    :width="400" 
    :trigger="null"
    theme="light"
    class="ai-sider"
  >
    <div class="ai-container">
      
      <div class="ai-header">
        <div class="header-left">
          <span class="title">新建的 AI 对话</span>
        </div>
        <div class="header-right">
          <a-tooltip title="新对话"><a-button type="text" size="small" @click="handleNewChat"><PlusOutlined /></a-button></a-tooltip>
          <a-tooltip title="全屏"><a-button type="text" size="small"><ExpandAltOutlined /></a-button></a-tooltip>
          <a-tooltip title="关闭"><a-button type="text" size="small" @click="closePanel"><CloseOutlined /></a-button></a-tooltip>
        </div>
      </div>

      <AiMessageList :messages="messages" />

      <AiInput @send="onSendMessage" />

    </div>
  </a-layout-sider>
</template>

<style lang="less" scoped>
.ai-sider {
  border-left: 1px solid v-bind('token.colorBorderSecondary');
  z-index: 50; 
  height: 100vh;
  
  :deep(.ant-layout-sider-children) {
    display: flex;
    flex-direction: column;
    height: 100%;
  }
}

.ai-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: v-bind('token.colorBgContainer');
}

.ai-header {
  height: 56px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  
  .header-left {
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 6px;
    transition: background 0.2s;
    .title { font-weight: 500; font-size: 14px; }
  }
  
  .header-right {
    display: flex;
    gap: 4px;
    color: #666;
  }
}
</style>