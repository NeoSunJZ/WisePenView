<script setup>
import { ref, computed } from 'vue';
import { theme } from 'ant-design-vue';
import {
  DownOutlined,
  CheckOutlined,
  EyeOutlined,
  FireOutlined,
  DeploymentUnitOutlined,
  AliwangwangOutlined,
  SortAscendingOutlined,
  AppstoreOutlined,
  CodeOutlined,
  RiseOutlined,
} from '@ant-design/icons-vue';

// 双向绑定选中值
const selectedModel = defineModel('value', { type: String, default: 'grok-4-fast' });

const { useToken } = theme;
const { token } = useToken();

const isOpen = ref(false);

// 假数据
const models = [
  {
    id: 'claude-sonnet',
    name: 'Claude Sonnet 3.5',
    icon: FireOutlined,
    color: '#D97706',
    tags: [{ text: 'New', type: 'purple' }],
    multiplier: '25x',
    vision: true, // 支持视觉
    usageRank: 1,
    category: 'reasoning',
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    icon: DeploymentUnitOutlined,
    color: '#10A37F',
    tags: [],
    multiplier: '17x',
    vision: true,
    usageRank: 2,
    category: 'all-round',
  },
  {
    id: 'doubao-pro',
    name: '豆包 Seed 1.6',
    icon: AliwangwangOutlined,
    color: '#1677FF',
    tags: [{ text: 'Free', type: 'success' }],
    multiplier: null,
    vision: false, // 无视觉
    usageRank: 6,
    category: 'chat',
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek R1',
    icon: DeploymentUnitOutlined,
    color: '#4F46E5',
    tags: [{ text: 'Reasoning', type: 'blue' }],
    multiplier: '7x',
    vision: false, // 纯文本推理模型
    usageRank: 4,
    category: 'reasoning',
  },
  {
    id: 'grok-4-fast',
    name: 'Grok 4.1 Fast',
    icon: DeploymentUnitOutlined,
    color: '#000000',
    tags: [{ text: 'Free', type: 'success' }],
    multiplier: '1x',
    vision: true,
    usageRank: 5,
    category: 'chat',
  },
  {
    id: 'claude-haiku',
    name: 'Claude Haiku 3',
    icon: FireOutlined,
    color: '#D97706',
    tags: [],
    multiplier: '8x',
    vision: false,
    usageRank: 3,
    category: 'chat',
  },
];


// 排序/筛选选项
const sortOptions = [
  { label: '按使用量', value: 'usage', icon: RiseOutlined },
  { label: '按字母', value: 'alpha', icon: SortAscendingOutlined },
  { label: '推理模型', value: 'reasoning', icon: AppstoreOutlined },
  { label: '编程模型', value: 'coding', icon: CodeOutlined },
];

const currentSort = ref('usage'); // 默认按使用量
const isSortDropdownOpen = ref(false);

// 动态计算列表标题
const listTitle = computed(() => {
  const map = {
    usage: '行业排名（按使用量）',
    alpha: '所有模型（A-Z）',
    reasoning: '深度推理模型',
    coding: '代码生成模型',
  };
  return map[currentSort.value] || '模型列表';
});

// 处理排序和筛选
const processedModels = computed(() => {
  let list = [...models];

  switch (currentSort.value) {
    case 'usage':
      return list.sort((a, b) => a.usageRank - b.usageRank);
    case 'alpha':
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case 'reasoning':
      return list.filter((m) => m.category === 'reasoning');
    case 'coding':
      return list.filter((m) => m.category === 'coding');
    default:
      return list;
  }
});

const currentModel = computed(() => models.find((m) => m.id === selectedModel.value) || models[0]);

const handleSelect = (modelId) => {
  selectedModel.value = modelId;
  isOpen.value = false;
};

const handleSortChange = (val) => {
  currentSort.value = val;
  isSortDropdownOpen.value = false;
};
</script>

<template>
  <div>
    <a-popover
      v-model:open="isOpen"
      trigger="click"
      placement="topRight"
      :arrow="false"
      overlayClassName="model-selector-popover"
      :getPopupContainer="(triggerNode) => triggerNode.parentNode"
    >
      <template #default>
        <div class="model-trigger">
          <component :is="currentModel.icon" :style="{ color: currentModel.color }" />
          <span class="trigger-text">{{ currentModel.name }}</span>
          <DownOutlined class="arrow-icon" />
        </div>
      </template>

      <template #content>
        <div class="selector-panel">
          <div class="panel-header">
            <span class="header-title">{{ listTitle }}</span>

            <a-dropdown v-model:open="isSortDropdownOpen" trigger="click" placement="bottomRight">
              <div class="header-sort">
                {{ sortOptions.find((o) => o.value === currentSort)?.label }}
                <DownOutlined style="font-size: 10px; margin-left: 4px" />
              </div>
              <template #overlay>
                <a-menu class="sort-menu">
                  <a-menu-item
                    v-for="opt in sortOptions"
                    :key="opt.value"
                    @click="handleSortChange(opt.value)"
                    :class="{ 'selected-sort': currentSort === opt.value }"
                  >
                    <template #icon><component :is="opt.icon" /></template>
                    <span>{{ opt.label }}</span>
                  </a-menu-item>
                </a-menu>
              </template>
            </a-dropdown>
          </div>

          <div class="model-list">
            <div
              v-for="(model, index) in processedModels"
              :key="model.id"
              class="model-item"
              :class="{ active: model.id === selectedModel }"
              @click="handleSelect(model.id)"
            >
              <div v-if="currentSort === 'usage'" class="rank-num">#{{ index + 1 }}</div>

              <div class="item-left">
                <div class="icon-wrapper">
                  <component :is="model.icon" :style="{ color: model.color, fontSize: '16px' }" />
                </div>

                <div class="model-name">
                  <span class="name-text">{{ model.name }}</span>
                </div>

                <a-tooltip v-if="model.vision" title="支持视觉识别">
                  <EyeOutlined class="vision-icon" />
                </a-tooltip>

                <div class="tags-row" v-if="model.tags && model.tags.length">
                  <a-tag
                    v-for="(tag, idx) in model.tags"
                    :key="idx"
                    :bordered="false"
                    :color="tag.type"
                    class="custom-tag"
                  >
                    {{ tag.text }}
                  </a-tag>
                </div>
              </div>

              <div class="item-right">
                <a-tag v-if="model.multiplier" class="multiplier" :bordered="false">
                    {{ model.multiplier }}
                </a-tag>
                <CheckOutlined v-if="model.id === selectedModel" class="check-icon" />
              </div>
            </div>
          </div>
        </div>
      </template>
    </a-popover>
  </div>
</template>

<style lang="less">
.model-selector-popover .ant-popover-inner {
  padding: 0 !important;
  border-radius: calc(v-bind('token.borderRadiusLG') * 1.5px); // 使用 LG 圆角的 1.5 倍
  overflow: hidden;
  box-shadow: v-bind('token.boxShadowSecondary');
}

.model-selector-popover .ant-popover-inner-content {
  padding: 0 !important;
}
</style>

<style lang="less" scoped>
.model-trigger {
  font-size: v-bind('token.fontSizeSM + "px"'); // 小字号
  color: v-bind('token.colorTextTertiary');
  display: flex;
  align-items: center;
  gap: v-bind('token.marginXS + "px"');
  cursor: pointer;
  transition: color 0.2s;

  &:hover {
    color: v-bind('token.colorText');
  }
}

.selector-panel {
  width: 400px; /* 稍微加宽一点以容纳更多信息 */
  background: var(--ant-control-item-bg-hover);
  display: flex;
  flex-direction: column;
  padding: 0 px;

  .panel-header {
    padding: v-bind('token.paddingXS + "px"') v-bind('token.paddingMD + "px"');
    border-bottom: 1px solid v-bind('token.colorBorderSecondary');
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: v-bind('token.colorBgLayout'); //头部稍微深一点的背景，增加层次

    .header-title {
      font-size: 12px;
      color: v-bind('token.colorTextSecondary');
      font-weight: 500;
    }

    .header-sort {
      font-size: v-bind('token.fontSizeSM + "px"');
      color: v-bind('token.colorText');
      background: v-bind('token.colorBgContainer');
      border: 1px solid v-bind('token.colorBorderSecondary');
      padding: 2px v-bind('token.paddingXS + "px"');
      border-radius: v-bind('token.borderRadiusSM + "px"');
      cursor: pointer;
      display: flex;
      align-items: center;
      transition: all 0.2s;

      &:hover {
        border-color: v-bind('token.colorPrimary');
        color: v-bind('token.colorPrimary');
      }
    }
  }

  .model-list {
    max-height: 400px;
    overflow-y: auto;
    padding: v-bind('token.paddingXS + "px"');
  }

  .model-item {
    display: flex;
    align-items: center;
    padding: v-bind('token.paddingXS + "px"') v-bind('token.paddingSM + "px"');
    margin-bottom: v-bind('token.marginXXS + "px"');
    cursor: pointer;
    border-radius: v-bind('token.borderRadius + "px"');
    transition: all 0.2s;
    position: relative;

    &:hover {
      background-color: v-bind('token.controlItemBgHover');
    }

    &.active {
      background-color: v-bind('token.controlItemBgActive');
      .name-text {
        font-weight: 600;
        color: v-bind('token.colorPrimary');
      }
    }

    .rank-num {
      width: 24px;
      font-size: v-bind('token.fontSizeSM + "px"');
      color: v-bind('token.colorTextQuaternary');
      // 等宽字体 Token
      font-family: v-bind('token.fontFamilyCode');
    }

    .item-left {
      display: flex;
      align-items: center;
      gap: v-bind('token.marginXS + "px"');
      flex: 1;
      min-width: 0;

      .icon-wrapper {
        width: 20px;
        display: flex;
        justify-content: center;
      }

      .model-name {
        font-size: v-bind('token.fontSize + "px"');
        color: v-bind('token.colorText');
      }

      .vision-icon {
        font-size: v-bind('token.fontSizeSM + "px"');
        color: v-bind('token.colorTextQuaternary');
      }

      .tags-row {
        display: flex;
        gap: v-bind('token.marginXS + "px"');
      }

      .custom-tag {
        font-size: 10px;
        padding: 0 5px;
        border-radius: v-bind('token.borderRadiusSM + "px"');
        height: 16px;
        line-height: 16px;
        font-weight: 500;
      }
    }

    .item-right {
      display: flex;
      align-items: center;
      gap: v-bind('token.marginXS + "px"');
      margin-left: auto;

      .multiplier {
        font-size: v-bind('token.fontSizeSM + "px"');
        color: v-bind('token.colorTextTertiary');
        background: v-bind('token.colorFillQuaternary');
        padding: 1px 4px;
        border-radius: v-bind('token.borderRadiusSM + "px"');
      }

      .check-icon {
        color: v-bind('token.colorPrimary');
        font-size: v-bind('token.fontSize + "px"');
      }
    }
  }
}
</style>
