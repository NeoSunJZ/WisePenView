<style scoped lang="less">
/deep/ .ant-tooltip-inner{
    box-shadow: unset !important;
}
/deep/ .ant-tooltip-arrow::after {
    box-shadow: unset !important;
}
</style>
<template>
  <div
    style="align-self: flex-end; display: flex; align-items: flex-start; width: 100%"
    :style="{
      'flex-direction': placement == 'right' ? 'row' : 'row-reverse',
    }"
  >
    <a-tooltip
      :placement="placement == 'right' ? 'rightTop' : 'leftTop'"
      :open="show"
      color="#e9eef6"
      :arrowPointAtCenter="true"
      :autoAdjustOverflow="false"
      :getPopupContainer="() => chatBoxElement"
      :overlayStyle="{
        position: 'relative',
        'max-width': '80%',
        width: 'fit-content',
        'box-shadow': 'unset',
      }"
    >
      <template #title>
        <div style="color: #1b1c1d; font-size: 16px">
          <slot name="content"></slot>
        </div>
      </template>
      <a-avatar :size="40">
        <slot name="avatar"></slot>
      </a-avatar>
    </a-tooltip>
    <div ref="chatBoxElement" style="flex: 1"></div>
  </div>
</template>
<script setup>
import { ref, defineProps, onMounted } from 'vue';
import Navbar from '@/components/base/nav/Navbar.vue';
import { useRouter } from 'vue-router';
import { Modal } from 'ant-design-vue';

const router = useRouter();

const chatContent = ref();
const chatBoxElement = ref();

const props = defineProps({
  placement: { default: 'right' },
});

const show = ref(false);

onMounted(() => {
  show.value = true;
});
</script>