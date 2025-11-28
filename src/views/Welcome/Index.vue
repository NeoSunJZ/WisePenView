<style lang="less" scoped>
/deep/ .ant-tabs-content-right {
  height: 100%;
}
</style>
<template>
  <a-layout>
    <a-layout-sider width="200" style="background: #fff" v-model:collapsed="collapsed" collapsible>
      <div class="logo" />
      <a-menu :selectedKeys="selectedKeys" v-model:openKeys="openKeys" mode="inline" :style="{ height: '100%', borderRight: 0 }">
        <div v-for="(submenu, index1) in menu" :key="index1">
          <a-menu-item v-if="submenu.items == undefined" :key="index1.toString()" @click="router.push({ name: submenu.name })">
            <template #icon>
              <font-awesome-icon :icon="submenu.icon" />
            </template>
            {{ submenu.label }}
          </a-menu-item>
        </div>
      </a-menu>
    </a-layout-sider>
    <a-layout style="height: 100%; display: flex">
      <a-row :gutter="16" style="flex: 1; min-height: 0px; padding: 16px">
        <a-col :span="12" style="height: 100%">
          <TEditor ref="editor" />
        </a-col>
        <a-col :span="12" style="height: 100%">
          <a-tabs v-model:activeKey="activeKey" tab-position="right" style="height: 100%" size="small">
            <a-tab-pane :key="1" tab="Chat" style="height: 100%">
              <a-card
                style="height: 100%"
                :bodyStyle="{
                  height: '100%',
                }"
              >
              <ChatRoom></ChatRoom>
              </a-card>
            </a-tab-pane>
            <a-tab-pane :key="2" tab="Assistant" style="height: 100%">
              <a-card
                style="height: 100%"
                :bodyStyle="{
                  height: '100%',
                }"
              >
              </a-card>
            </a-tab-pane>
          </a-tabs>
        </a-col>
      </a-row>

      <a-layout-footer style="text-align: left; flex: 0; padding: 0px 16px 16px">
        Fudan University & Oriole Software ©2024 Created by <a href="mailto:jzsun24@m.fudan.edu.cn">远致Neo</a>
        <a-divider type="vertical" />
        <a @click="about">关于系统</a>
      </a-layout-footer>
    </a-layout>
  </a-layout>
</template>
<script setup>
import { ref, defineProps, onMounted } from 'vue';
import Navbar from '@/components/base/nav/Navbar.vue';
import { useRouter } from 'vue-router';
import { Modal } from 'ant-design-vue';
import { h } from 'vue';

import TEditor from '@/components/TEditor.vue';
import ChatRoom from './components/chat/ChatRoom.vue';
const EditorContent = ref('123');
const getContent = (v) => {};

const router = useRouter();

const menu = [
  {
    label: '新建项目',
    icon: ['fas', 'home'],
    name: 'Welcome',
  },
  {
    label: 'Test A',
    icon: ['fas', 'book'],
  },
];

const collapsed = ref(false);

const toggleCollapsed = () => {
  collapsed.value = !collapsed.value;
};

const selectedKeys = ref([]);
const openKeys = ref([]);
const role = ref('student');

onMounted(() => {
  let nowUserInfo = localStorage.getItem('userInfo');
  if (nowUserInfo != undefined) {
    role.value = JSON.parse(nowUserInfo).role;
  }
});

const about = () => {
  Modal.info({
    title: '关于系统',
    content: h('div', {}, [
      h('p', '本系统版权归属烟台数方软件有限责任公司（Oriole Software）所有。本系统得到了 复旦大学 彭鑫教授 的资助与指导。'),
      h('p', '系统版本：V0.0.1.build-/-.-/- 初始版'),
    ]),
    onOk() {
      console.log('ok');
    },
  });
};
</script>