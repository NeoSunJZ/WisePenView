<script setup>
import { ref } from 'vue';
import { theme } from 'ant-design-vue';
import { 
  PlusOutlined, 
  SettingOutlined, 
  SearchOutlined, 
  SendOutlined,
  RobotOutlined
} from '@ant-design/icons-vue';

import AiModelSelector from './ChatModelSelector.vue';

const emit = defineEmits(['send']);

// 【核心】：获取全局一致的 Token 系统
const { useToken } = theme;
const { token } = useToken();

const inputValue = ref('');
const currentModelId = ref('grok-4-fast'); // [新增] 状态管理

const handleEnter = (e) => {
  if (!e.shiftKey) {
    e.preventDefault();
    triggerSend();
  }
};

const triggerSend = () => {
  if (!inputValue.value.trim()) return;
  emit('send', inputValue.value);
  inputValue.value = '';
};
</script>

<template>
  <div class="ai-input-wrapper">
    
    <div class="input-card">
      <a-textarea 
        v-model:value="inputValue" 
        placeholder="输入消息..." 
        :auto-size="{ minRows: 1, maxRows: 5 }"
        :bordered="false"
        class="custom-textarea"
        @keydown.enter="handleEnter"
      />
      
      <div class="toolbar-row">
        <div class="tools-left">
          <a-tooltip title="上传"><a-button type="text" size="small" class="tool-btn"><PlusOutlined /></a-button></a-tooltip>
          <a-tooltip title="设置"><a-button type="text" size="small" class="tool-btn"><SettingOutlined /></a-button></a-tooltip>
          <a-tooltip title="搜索"><a-button type="text" size="small" class="tool-btn"><SearchOutlined /></a-button></a-tooltip>
        </div>
        
        <div class="tools-right">

          <AiModelSelector v-model:value="currentModelId" />
          
          <a-button 
            type="primary" 
            shape="circle" 
            size="small" 
            :disabled="!inputValue.trim()"
            class="send-btn" 
            @click="triggerSend"
          >
            <SendOutlined />
          </a-button>
        </div>
      </div>
    </div>
    
    <div class="footer-tip">AI 内容仅供参考，请仔细甄别</div>
  </div>
</template>

<style lang="less" scoped>
.ai-input-wrapper {
  // 间距也使用 Token (paddingMD 通常是 16px)
  padding: v-bind('token.paddingMD + "px"'); 
  flex-shrink: 0;
  
  .input-card {
    background: v-bind('token.colorBgContainer'); //容器背景色
    border: 1px solid v-bind('token.colorBorderSecondary'); // 次级边框色
    border-radius: calc(v-bind('token.borderRadiusLG') * 1.5px); // 使用 LG 圆角的 1.5 倍
    box-shadow: v-bind('token.boxShadowTertiary'); // 使用 AntD 预设的阴影系统
    padding: v-bind('token.paddingSM + "px"'); // 内部间距
    display: flex;
    flex-direction: column;
    gap: v-bind('token.marginXS + "px"');
    transition: all 0.2s;
    
    &:focus-within { //聚焦时
      border-color: v-bind('token.colorPrimary'); // 主色边框色
      box-shadow: v-bind('token.boxShadowSecondary'); // 次级阴影
    }
    
    .custom-textarea {
      padding: 0;
      font-size: v-bind('token.fontSize + "px"');
      resize: none;
      color: v-bind('token.colorText');
      &::placeholder { 
        color: v-bind('token.colorTextPlaceholder'); 
      }
    }
    
    .toolbar-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .tools-left {
        display: flex;
        gap: v-bind('token.marginXS + "px"');
        
        .tool-btn { 
          color: v-bind('token.colorTextTertiary'); // 图标用三级文本色
          &:hover { 
            color: v-bind('token.colorText'); // 悬停变深
          } 
        }
      }
      
      .tools-right {
        display: flex;
        align-items: center;
        gap: v-bind('token.marginSM + "px"');
        
        .send-btn {
          // 确保背景色是品牌色
          background: v-bind('token.colorPrimary');
          // 确保文字颜色是白色 (或者品牌色对应的文本色)
          color: #fff; 
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: v-bind('token.boxShadow'); // 按钮自带阴影
        }
      }
    }
  }
  
  .footer-tip {
    text-align: center;
    font-size: v-bind('token.fontSizeSM + "px"'); // 小字号
    color: v-bind('token.colorTextQuaternary'); // 最淡的文本色
    margin-top: v-bind('token.marginXS + "px"');
  }
}
</style>