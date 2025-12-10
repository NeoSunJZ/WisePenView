<style lang="less" scoped>

.custom-sider {
  ::v-deep .ant-layout-sider-children {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  &.ant-layout-sider-collapsed {
      ::v-deep .ant-menu-item-group-title {
          display: none !important;
          opacity: 0;
      }
      
      ::v-deep .ant-menu-title-content {
          display: none !important;
          opacity: 0;
      }
  }

  // 头部区域
  .sider-header {
    height: 64px;
    display: flex;
    align-items: center;
    padding: 0 24px;
    font-size: 18px;
    font-weight: bold;
    gap:10px;

    .logo-icon {
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .trigger-btn {
      font-size: 18px;
      cursor: pointer;
      transition: color 0.3s;
      padding: 1px 6px;
      
      // collapsed状态下需要居中显示
      .ant-layout-sider-collapsed & {
        margin: 0 auto;
        justify-content: center; // 强制内容水平居中
      }
    }
  }

  // 菜单区域
  .menu-container {
    flex: 1;
    overflow-y: auto;
    padding-top: 10px;

    .custom-menu {
      border-right: none;
    }
  }

  // 底部区域
  .sider-footer {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 16px;
    cursor: pointer;
    transition: all 0.3s;

    .user-info {
      margin-left: 10px;
      display: flex;
      flex-direction: column;
      flex: 1;
      line-height: 1.2;

      .username {
        font-size: 14px;
        font-weight: 500;
      }

      .user-tag {
        font-size: 10px;
      }
    }

    .footer-icon {
      font-size: 12px;
    }
  }
}
</style>

<template>
    <a-layout-sider v-model:collapsed="collapsed" collapsible theme="light" width="260" :trigger="null" class="custom-sider">
      <div class="sider-header">
        <a-button type="text" @click="toggleCollapsed" class="trigger-btn">
          <MenuUnfoldOutlined v-if="collapsed" />
          <MenuFoldOutlined v-else />
        </a-button>

        <div class="logo-icon" v-show="!collapsed">
          <img src="@/assets/images/logo-icon.png" height="32px" />
        </div>
        <span v-if="!collapsed" class="logo-text">WisePen</span>
      </div>

      <div class="menu-container">
        <a-menu
          v-model:openKeys="state.openKeys"
          v-model:selectedKeys="state.selectedKeys"
          mode="inline"
          theme="light"
          :items="items"
          class="custom-menu"
        ></a-menu>
      </div>

      <div class="sider-footer">
        <a-avatar size="small" style="background-color: #fde3cf; color: #f56a00">US</a-avatar>
        <div v-if="!collapsed" class="user-info">
          <span class="username">user_1008</span>
          <span class="user-tag">FREE</span>
        </div>
        <DownOutlined v-if="!collapsed" class="footer-icon" />
      </div>
    </a-layout-sider>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { h } from 'vue';

import {
  PlusCircleFilled,
  FileTextOutlined,
  DownOutlined,
  MenuUnfoldOutlined, // 引入展开图标
  MenuFoldOutlined, // 引入收起图标
} from '@ant-design/icons-vue';

const collapsed = ref(false);

const toggleCollapsed = () => {
  collapsed.value = !collapsed.value;
};

const state = reactive({ selectedKeys: ['1'], openKeys: [] });

const items = reactive([
  {
    key: '1',
    // 使用 h 函数自定义图标样式，实现蓝色的加号
    icon: () => h(PlusCircleFilled, { style: 'color: #1890ff; font-size: 18px;' }),
    label: '新聊天',
  },
  {
    key: '2',
    icon: () => h(FileTextOutlined),
    label: '文档与云盘',
  },
  // 分组：聊天记录
  {
    type: 'group',
    label: '聊天记录',
    key: 'grp1',
    children: [
      { key: 'history1', label: '暂无会话', disabled: true }, // 示例占位
    ],
  },
  // 分组：文档
  {
    type: 'group',
    label: '文档',
    key: 'grp2',
    children: [
      { key: 'doc1', label: '暂无文档', disabled: true },
      // 这里添加加号按钮可以通过自定义 label 实现，或者只是普通的菜单项
    ],
  },
]);
</script>