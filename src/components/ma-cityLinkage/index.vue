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
  <a-cascader
    v-if="props.type === 'cascader'"
    v-model="val"
    :options="jsonData"
    :field-names="props.mode === 'name' ? { value: 'name', label: 'name' } : { value: 'code', label: 'name' }"
    check-strictly
    allow-search
    expand-trigger="hover"
  />
  <a-space v-else>
    <a-select
      v-model="selectData.province"
      :options="province"
      :field-names="props.mode === 'name' ? { value: 'name', label: 'name' } : { value: 'code', label: 'name' }"
      allow-search
      allow-clear
      placeholder="请选择省/直辖市/自治区"
      :style="{ width: '220px' }"
      @clear="
        () => {
          selectData.city = ''
          selectData.area = ''
        }
      "
      @change="provinceChange"
    />
    <a-select
      v-model="selectData.city"
      :options="city"
      :field-names="props.mode === 'name' ? { value: 'name', label: 'name' } : { value: 'code', label: 'name' }"
      allow-search
      allow-clear
      placeholder="请选择地级市/市辖区"
      :style="{ width: '220px' }"
      @clear="() => (selectData.area = '')"
      @change="cityChange"
    />
    <a-select
      v-model="selectData.area"
      :options="area"
      :field-names="props.mode === 'name' ? { value: 'name', label: 'name' } : { value: 'code', label: 'name' }"
      allow-search
      allow-clear
      :style="{ width: '220px' }"
      placeholder="请选择区县"
    />
  </a-space>
</template>

<script setup lang="ts">
import { isObject } from 'lodash-es'
import jsonData from './lib/city.json'
const props = defineProps({
  modelValue: [Number, String, Object],
  type: { type: String, default: 'select' },
  mode: { type: String, default: 'name' },
})

const emit = defineEmits(['update:modelValue'])

interface CityOption {
  code: string
  name: string
  children?: CityOption[]
}

const val = ref<number | string | {
  province?: string
  city?: string
  area?: string
}>()
const selectData = ref({ province: '', city: '', area: '' })
const province = ref<CityOption[]>()
const city = ref<CityOption[]>()
const area = ref<CityOption[]>()

if (props.type === 'select') {
  province.value = jsonData.map((item) => {
    return { code: item.code, name: item.name }
  })
}

const provinceChange = (val) => {
  jsonData.forEach((item) => {
    if (props.mode === 'name' && val === item.name)
      city.value = item.children

    if (props.mode === 'code' && val === item.code)
      city.value = item.children
  })
}

const cityChange = (val) => {
  city.value?.forEach((item) => {
    if (props.mode === 'name' && val === item.name)
      area.value = item.children

    if (props.mode === 'code' && val === item.code)
      area.value = item.children
  })
}

const setSelectData = () => {
  if (props.type === 'select') {
    if (val.value && isObject(val.value)) {
      selectData.value.province = val.value.province ? val.value.province : ''
      selectData.value.city = val.value.city ? val.value.city : ''
      selectData.value.area = val.value.area ? val.value.area : ''
      selectData.value.province && provinceChange(selectData.value.province)
      selectData.value.city && selectData.value.province && cityChange(selectData.value.city)
    }
  }
}

val.value = props.modelValue

watch(
  () => props.modelValue,
  vl => () => {
    val.value = vl
    setSelectData()
  },
  { deep: true },
)

watch(
  () => val.value,
  vl => emit('update:modelValue', vl),
)

watch(
  () => selectData.value,
  vl => emit('update:modelValue', vl),
  { deep: true },
)

setSelectData()
</script>

<script lang="ts">
export default {
  name: 'MaCityLinkage',
}
</script>
