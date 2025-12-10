<script setup>
import { ref, computed, watch, nextTick } from 'vue';
import { theme } from 'ant-design-vue';
import { RobotOutlined } from '@ant-design/icons-vue';

// 接收父组件传来的消息列表
const props = defineProps({
  messages: {
    type: Array,
    default: () => [],
  },
});

const { useToken } = theme;
const { token } = useToken();

const scrollRef = ref(null);
const showWelcome = computed(() => props.messages.length === 0);

// 监听消息变化，自动滚动到底部
watch(
  () => props.messages.length,
  () => {
    nextTick(() => {
      if (scrollRef.value) {
        scrollRef.value.scrollTop = scrollRef.value.scrollHeight;
      }
    });
  }
);
</script>

<template>
  <div class="ai-message-list" ref="scrollRef">
    <div v-if="showWelcome" class="welcome-view">
      <div class="mascot-area">
        <RobotOutlined class="mascot-icon" />
      </div>
      <h2 class="welcome-title">你好，我是AI助理小W</h2>
      <p class="welcome-subtitle">今天想做点什么？</p>
    </div>

    <div v-else class="message-container">
      <div v-for="msg in messages" :key="msg.id" class="message-row" :class="msg.role">
        <div v-if="msg.role === 'ai'" class="avatar-container ai">
          <RobotOutlined />
        </div>

        <div class="bubble">
          {{ msg.content }}
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.ai-message-list {
  flex: 1;
  overflow-y: auto;
  padding: 0 v-bind('token.paddingLG + "px"');
  position: relative;
  scroll-behavior: smooth;

  /* 欢迎页样式 */
  .welcome-view {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-bottom: 80px;

    .mascot-area {
      margin-bottom: v-bind('token.marginLG + "px"');
      .mascot-icon {
        font-size: 64px;
        color: v-bind('token.colorPrimary');
      }
    }

    .welcome-title {
      font-size: v-bind('token.fontSizeHeading3 + "px"');
      font-weight: 600;
      color: v-bind('token.colorText');
      margin-bottom: v-bind('token.marginXS + "px"');
    }

    .welcome-subtitle {
      font-size: v-bind('token.fontSizeHeading3 + "px"');
      font-weight: 600;
      color: v-bind('token.colorInfo');
    }
  }

  /* 消息气泡样式 */
  .message-container {
    padding-top: v-bind('token.paddingLG + "px"');
    padding-bottom: v-bind('token.paddingLG + "px"');

    .message-row {
      display: flex;
      gap: v-bind('token.marginSM + "px"');
      margin-bottom: v-bind('token.marginLG + "px"');

      /* 用户样式 */
      &.user {
        flex-direction: row-reverse;
        .bubble {
          background: v-bind('token.colorFillTertiary');
          color: v-bind('token.colorText');
          border-radius: 20px 20px 4px 20px;
        }
      }

      /* AI 样式 */
      &.ai {
        .bubble {
          background: transparent;
          padding: 0;
          color: v-bind('token.colorText');
          line-height: 1.6;
        }
      }

      .avatar-container {
        width: v-bind('token.controlHeight + "px"');
        height: v-bind('token.controlHeight + "px"');
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;

        &.ai {
          background: v-bind('token.colorPrimaryBg');
          color: v-bind('token.colorPrimary');
        }
      }

      .bubble {
        padding: v-bind('token.paddingSM + "px"') v-bind('token.paddingMD + "px"');
        max-width: 85%;
        font-size: v-bind('token.fontSize + "px"');
        word-wrap: break-word;
      }
    }
  }
}
</style>
