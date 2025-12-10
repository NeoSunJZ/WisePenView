<script setup>
import { ref, reactive, computed } from 'vue';
import { theme } from 'ant-design-vue';
import {
  PlusOutlined,
  UploadOutlined,
  UnorderedListOutlined, // 列表视图图标
  AppstoreOutlined, // 网格视图图标
  SearchOutlined,
  FileTextOutlined,
  MoreOutlined,
  DownOutlined,
} from '@ant-design/icons-vue';

const { useToken } = theme;
const { token } = useToken();

// --- 状态管理 ---
const currentTab = ref('docs'); // docs | images
const viewMode = ref('list'); // list | grid
const searchText = ref('');

// 模拟文件数据
const files = reactive([
  {
    id: 1,
    name: '未命名文档',
    type: 'doc',
    owner: 'user_1008',
    updatedAt: '大约 5 小时前',
    icon: FileTextOutlined,
  },
  {
    id: 2,
    name: '英语作文1',
    type: 'doc',
    owner: 'user_1008',
    updatedAt: '2 天前',
    icon: FileTextOutlined,
  },
  {
    id: 3,
    name: '英语作文2',
    type: 'sheet',
    owner: 'Admin',
    updatedAt: '1 周前',
    icon: FileTextOutlined,
  },
]);

// 简单的筛选逻辑
const filteredFiles = computed(() => {
  if (!searchText.value) return files;
  return files.filter((f) => f.name.includes(searchText.value));
});
</script>

<template>
  <div class="file-manager-container">
    <header class="manager-header">
      <div class="header-title-area">
        <h1 class="page-title">文档与云盘</h1>
        <p class="page-subtitle">管理您的项目和文档</p>
      </div>

      <div class="header-actions">
        <a-dropdown trigger="click">
          <a-button type="primary" class="btn-new">
            <template #icon><PlusOutlined /></template>
            新建
            <DownOutlined class="icon-xs" />
          </a-button>
          <template #overlay>
            <a-menu>
              <a-menu-item key="1">新建文档</a-menu-item>
              <a-menu-item key="2">新建文件夹</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>

        <a-button class="btn-upload">
          <template #icon><UploadOutlined /></template>
          上传
        </a-button>

        <a-button class="btn-icon-only">
          <UnorderedListOutlined />
        </a-button>
      </div>
    </header>

    <div class="filter-bar">
      <div class="custom-tabs">
        <div
          class="tab-item"
          :class="{ active: currentTab === 'docs' }"
          @click="currentTab = 'docs'"
        >
          文档
        </div>
        <div
          class="tab-item"
          :class="{ active: currentTab === 'images' }"
          @click="currentTab = 'images'"
        >
          图片
        </div>
      </div>

      <div class="search-wrapper">
        <a-input v-model:value="searchText" placeholder="搜索项目或文档..." class="custom-search">
          <template #prefix>
            <SearchOutlined style="color: #ccc" />
          </template>
        </a-input>
      </div>
    </div>

    <div class="file-list-area">
      <div class="list-header">
        <div class="col-name">名称</div>
        <div class="col-owner">所有者</div>
        <div class="col-date">最近更新</div>
        <div class="col-action"></div>
      </div>

      <div class="list-body">
        <div v-for="file in filteredFiles" :key="file.id" class="file-row">
          <div class="col-name">
            <div class="file-icon-wrapper">
              <component :is="file.icon" />
            </div>
            <span class="file-name-text">{{ file.name }}</span>
          </div>

          <div class="col-owner">
            <a-avatar size="small" style="background: #f56a00; margin-right: 8px">U</a-avatar>
            {{ file.owner }}
          </div>

          <div class="col-date">{{ file.updatedAt }}</div>

          <div class="col-action">
            <a-button type="text" size="small" class="btn-more">
              <MoreOutlined />
            </a-button>
          </div>
        </div>

        <div class="list-footer">没有更多了</div>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
/* 容器 */
.file-manager-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: v-bind('token.colorBgContainer');
  padding: 0 v-bind('token.paddingXL + "px"'); /* 左右大留白 */
}

/* --- 1. Header --- */
.manager-header {
  padding-top: v-bind('token.paddingXL + "px"');
  padding-bottom: v-bind('token.paddingLG + "px"');
  display: flex;
  justify-content: space-between;
  align-items: flex-start;

  .header-title-area {
    .page-title {
      font-size: v-bind('token.fontSizeHeading3 + "px"');
      font-weight: 600;
      color: v-bind('token.colorText');
      margin-bottom: v-bind('token.marginXXS + "px"');
      line-height: 1.2;
    }
    .page-subtitle {
      font-size: v-bind('token.fontSize + "px"');
      color: v-bind('token.colorTextTertiary');
    }
  }

  .header-actions {
    display: flex;
    gap: v-bind('token.marginSM + "px"');

    /* 仿截图的黑色按钮 */
    .btn-new {
      height: v-bind('token.controlHeight + "px"');
      padding: 0 v-bind('token.paddingMD + "px"');
      border-radius: v-bind('token.borderRadius + "px"');
      box-shadow: v-bind('token.boxShadowSecondary'); // 加一点投影增加层次

      .icon-xs {
        font-size: 10px;
        margin-left: 4px;
      }
    }

    /* 白色按钮 */
    .btn-upload,
    .btn-icon-only {
      height: v-bind('token.controlHeight + "px"');
      border-radius: v-bind('token.borderRadius + "px"');
      border-color: v-bind('token.colorBorder');
      color: v-bind('token.colorText');
    }

    .btn-icon-only {
      width: v-bind('token.controlHeight + "px"');
      padding: 0;
    }
  }
}

/* --- 2. Filter Bar --- */
.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: flex-end; /* 底部对齐，配合 Tab 的下划线 */
  margin-bottom: v-bind('token.marginLG + "px"');
  border-bottom: 1px solid v-bind('token.colorBorderSecondary'); // 贯穿整行的底线
}

.custom-tabs {
  display: flex;
  gap: v-bind('token.paddingXL + "px"');

  .tab-item {
    font-size: v-bind('token.fontSizeLG + "px"');
    padding-bottom: v-bind('token.paddingSM + "px"');
    cursor: pointer;
    color: v-bind('token.colorTextSecondary');
    font-weight: 500;
    position: relative;
    transition: color 0.2s;

    &:hover {
      color: v-bind('token.colorText');
    }

    /* 选中态：黑色文字 + 底部黑线 */
    &.active {
      color: v-bind('token.colorText');

      &::after {
        content: '';
        position: absolute;
        bottom: -1px; /* 盖住父级的 border-bottom */
        left: 0;
        width: 100%;
        height: 2px;
        background: v-bind('token.colorPrimary');
      }
    }
  }
}

.search-wrapper {
  margin-bottom: v-bind('token.marginXS + "px"');
  width: 320px;
}

/* --- 3. File List --- */
.file-list-area {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* 表格通用 Grid */
.list-header,
.file-row {
  display: grid;
  grid-template-columns: 3fr 1fr 1fr 40px; /* 定义列宽 */
  gap: v-bind('token.paddingMD + "px"');
  padding: v-bind('token.paddingSM + "px"') 0;
  align-items: center;
}

.list-header {
  border-bottom: 1px solid v-bind('token.colorBorderSecondary');
  margin-bottom: v-bind('token.marginXS + "px"');

  div {
    font-size: v-bind('token.fontSizeSM + "px"');
    color: v-bind('token.colorTextTertiary');
  }
}

.file-row {
  border-radius: v-bind('token.borderRadiusLG + "px"');
  /* 为了让 hover 态撑满，这里用负 margin */
  padding-left: v-bind('token.paddingSM + "px"');
  padding-right: v-bind('token.paddingSM + "px"');
  margin: 0 calc(v-bind('token.paddingSM + "px"') * -1);
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: v-bind('token.controlItemBgHover');

    .btn-more {
      opacity: 1;
    }
  }

  .col-name {
    display: flex;
    align-items: center;
    gap: v-bind('token.marginSM + "px"');

    .file-icon-wrapper {
      font-size: 20px;
      color: v-bind('token.colorTextSecondary');
    }

    .file-name-text {
      font-size: v-bind('token.fontSize + "px"');
      color: v-bind('token.colorText');
      font-weight: 500;
    }
  }

  .col-owner {
    font-size: v-bind('token.fontSize + "px"');
    color: v-bind('token.colorTextSecondary');
    display: flex;
    align-items: center;
  }

  .col-date {
    font-size: v-bind('token.fontSize + "px"');
    color: v-bind('token.colorTextTertiary');
  }

  .col-action {
    display: flex;
    justify-content: flex-end;

    .btn-more {
      color: v-bind('token.colorTextSecondary');
      opacity: 0; // 默认隐藏操作按钮
      transition: opacity 0.2s;
    }
  }
}

.list-footer {
  margin-top: v-bind('token.paddingXL + "px"');
  text-align: center;
  font-size: v-bind('token.fontSizeSM + "px"');
  color: v-bind('token.colorTextQuaternary');
}
</style>
