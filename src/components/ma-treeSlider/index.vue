<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<template>
  <div class="flex flex-col w-full h-full">
    <a-input-group class="mb-2 w-full" size="mini">
      <a-input :placeholder="props?.searchPlaceholder" allow-clear @input="changeKeyword" @clear="resetData" />
      <a-button @click="onChangeExpand">
        {{ isExpand ? '折叠' : '展开' }}
      </a-button>
    </a-input-group>
    <a-tree
      ref="maTree"
      v-model:selected-keys="selectedKeys"
      block-node
      :data="treeData"
      class="h-full w-full"
      :field-names="props.fieldNames"
      v-bind="$attrs"
      @select="handlerSelect"
    >
      <template v-if="props.icon" #icon>
        <component :is="props.icon" />
      </template>
    </a-tree>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  modelValue: { type: Array, default: () => ([]) },
  searchPlaceholder: { type: String },
  selectedKeys: { type: Array, default: () => ([]) },
  fieldNames: {
    type: Object,
    default: () => {
      return { title: 'label', value: 'code' }
    },
  },
  icon: { type: String, default: undefined },
})

const emit = defineEmits(['click'])

const treeData = ref<any[]>()
const selectedKeys = ref<any[]>([])
const maTree = ref()
const isExpand = ref(false)

onMounted(() => (selectedKeys.value = props.selectedKeys))

watch(
  () => props.modelValue,
  (val) => {
    treeData.value = val
  },
)

const onChangeExpand = () => {
  isExpand.value ? maTree.value.expandAll(false) : maTree.value.expandAll(true)
  isExpand.value = !isExpand
}

const handlerSelect = (item, data) => {
  selectedKeys.value = [item]
  emit('click', ...[item, data])
}

const resetData = () => (treeData.value = props.modelValue)

const changeKeyword = (keyword) => {
  if (!keyword || keyword === '') {
    treeData.value = [...props.modelValue]
    return false
  }
  treeData.value = searchNode(keyword)
}

const searchNode = (keyword) => {
  const loop = (data) => {
    const tree: any[] = []
    data?.map((item) => {
      if (item.children && item.children.length > 0) {
        const temp = loop(item.children)
        tree.push(...temp)
      }
      else if (item[props.fieldNames.title].includes(keyword)) {
        tree.push(item)
      }
      return tree
    })

    return tree
  }
  return loop(props.modelValue)
}

defineExpose({ maTree })
</script>

<script lang="ts">
export default {
  name: 'MaTreeSlider',
}
</script>

<style scoped lang="less">
:deep(.arco-tree-node:hover) {
  background-color: var(--color-fill-2);
  border-radius: 3px;
}
:deep(.arco-tree-node-switcher) {
  margin-left: 2px;
}
</style>
