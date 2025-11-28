<template>
  <a-flex gap="middle" vertical justify="space-between" style="height: 100%">
    <a-select ref="select" style="width: 150px; flex: 0" @focus="focus" @change="handleChange">
      <a-select-option value="jack">DeepSeek V3</a-select-option>
      <a-select-option value="lucy">GPT 4o</a-select-option>
    </a-select>
    <a-flex gap="middle" vertical style="flex: 1; overflow-y: scroll; min-height: 0; padding-right: 20px">
      <ChatBox :placement="chat.role == 'User'?'left':'right'" v-for="chat,index in chats" :key="index">
        <template #content>
          <span>{{chat.content}}</span>
        </template>
        <template #avatar> 
            <font-awesome-icon icon="fa-solid fa-user" v-if="chat.role == 'User'" /> 
            <font-awesome-icon icon="fa-solid fa-robot" v-else/>
        </template>
      </ChatBox>
    </a-flex>
    <a-card style="flex: 0" size="small">
      <a-flex gap="small" vertical>
        <a-textarea v-model:value="value" placeholder="Send A Message" :bordered="false" :autosize="{ minRows: 1, maxRows: 3 }" />
        <a-button type="primary" shape="circle" style="align-self: flex-end">
          <template #icon>
            <font-awesome-icon icon="fa-solid fa-paper-plane" />
          </template>
        </a-button>
      </a-flex>
    </a-card>
  </a-flex>
</template>
<script setup>
import { ref, defineProps, onMounted } from 'vue';
import Navbar from '@/components/base/nav/Navbar.vue';
import { useRouter } from 'vue-router';
import { Modal } from 'ant-design-vue';
import { h } from 'vue';

import ChatBox from './ChatBox.vue';

const chats = ref([
  {
    role: 'System',
    content: '有什么可以帮你的吗？',
  },
  {
    role: 'User',
    content:
      '请帮我翻译：过度数据暴露（Excessive Data Exposure,EDE），即API向客户端返回了超出其功能所需的冗余数据，已成为一种普遍且严峻的安全威胁。然而，针对此类漏洞的自动化检测技术尚不完善，现有方法（尤其黑盒模糊测试）普遍在准确性与效率方面存在显著瓶颈。为应对这些挑战，我们提出了Mockingbird——一个基于静态辅助的动态分析方法的自动化检测工具。该工具利用JavaScript Proxy机制进行高效的动态污点传播追踪，从而精准识别那些从API响应传输至客户端却从未被任何预期功能（如UI渲染、状态管理）所消费的“悬置数据”。此外，针对该领域标准评估基准缺失的难题，我们进一步构建了首个持久化的EDE评估基准EDEBench，其中包含8个流行的、基于多样化技术栈构建的开源Web项目。在EDEBench上的实验评估表明，与现有技术相比，Mockingbird的F1分数平均提升了XX%（精确率提升XX%，召回率提升XX%），且检测速度提升了近20倍，并能有效适用于所有测试的框架，这充分显示了我们工具的准确性、适用性和效率。代码见xxx。',
  },
  {
    role: 'System',
    content:
      "好的，这是您提供的文本的英文翻译： Excessive Data Exposure (EDE), where an API returns redundant data to the client beyond what is required for its functionality, has become a prevalent and critical security threat. However, automated detection techniques for such vulnerabilities remain immature, and existing methods (particularly black-box fuzzing) generally face significant bottlenecks in accuracy and efficiency. To address these challenges, we propose Mockingbird—an automated detection tool based on a static-assisted dynamic analysis approach. The tool leverages the JavaScript Proxy mechanism for efficient dynamic taint tracking to precisely identify dangling data: information that is transmitted from an API response to the client but is never consumed by any intended functionality (such as UI rendering or state management). Furthermore, to tackle the lack of a standard evaluation benchmark in this field, we have constructed EDEBench, the first persistent EDE evaluation benchmark, comprising 8 popular open-source web projects built on diverse technology stacks. Experimental evaluations on EDEBench show that, compared to existing techniques, Mockingbird improves the average F1-score by XX% (with a XX% increase in precision and a XX% increase in recall) and boosts detection speed by nearly 20-fold. It is also effective across all tested frameworks, fully demonstrating our tool's accuracy, applicability, and efficiency. The code is available at xxx.除了翻译之外，我还可以为您做什么？例如，我们可以探讨如何让这段摘要对非技术背景的读者更具吸引力，或者讨论其中提到的具体技术，如 JavaScript Proxy或污点分析。",
  },
]);

onMounted(() => {});
</script>