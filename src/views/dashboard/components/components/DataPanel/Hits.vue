<template>
  <div>
    <a-grid v-for="(hitsItem, index) in hitsGroup" :key="index" :cols="24" :row-gap="16" class="panel">
      <a-grid-item
        v-for="(item, key) of hitsItem.value"
        :key="key"
        class="panel-col"
        :span="{ xs: 8, sm: 8, md: 8, lg: 8, xl: 8, xxl: 8 }"
      >
        <a-space>
          <a-avatar v-if="item.avatar" :size="54" class="col-avatar">
            <img
              alt="avatar"
              :src="item.avatar"
            >
          </a-avatar>
          <a-statistic
            :title="item.title"
            :value="item.value"
            :precision="0"
            :value-from="0"
            animation
            show-group-separator
          >
            <template v-if="item.suffix" #suffix>
              次
            </template>
          </a-statistic>
        </a-space>
      </a-grid-item>
      <a-grid-item :span="24">
        <a-divider class="panel-border" />
      </a-grid-item>
    </a-grid>
  </div>
</template>

<script lang="ts" setup>
import { useApi } from '@/api'

const dayHits = ref({
  pc: {
    avatar: '//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/288b89194e657603ff40db39e8072640.svg~tplv-49unhts6dw-image.image',
    title: '今日PC端点击量',
    value: 0,
    suffix: '次',
  },
  h5: {
    avatar: '//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/fdc66b07224cdf18843c6076c2587eb5.svg~tplv-49unhts6dw-image.image',
    title: '今日H5端点击量',
    value: 0,
    suffix: '次',
  },
  total: {
    avatar: '//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/77d74c9a245adeae1ec7fb5d4539738d.svg~tplv-49unhts6dw-image.image',
    title: '今日合计点击量',
    value: 0,
    suffix: '次',
  },
})
const monthHits = ref({
  pc: {
    avatar: '//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/288b89194e657603ff40db39e8072640.svg~tplv-49unhts6dw-image.image',
    title: '当月PC端点击量',
    value: 0,
    suffix: '次',
  },
  h5: {
    avatar: '//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/fdc66b07224cdf18843c6076c2587eb5.svg~tplv-49unhts6dw-image.image',
    title: '当月H5端点击量',
    value: 0,
    suffix: '次',
  },
  total: {
    avatar: '//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/77d74c9a245adeae1ec7fb5d4539738d.svg~tplv-49unhts6dw-image.image',
    title: '当月合计点击量',
    value: 0,
    suffix: '次',
  },
})
const hitsGroup = ref([dayHits, monthHits])

async function getDailyHits() {
  const { data } = await useApi.sta.getDailyHits()
  dayHits.value.pc.value = data.day.hits
  dayHits.value.h5.value = data.day.h5_hits
  dayHits.value.total.value = data.day.hits + data.day.h5_hits
  monthHits.value.pc.value = data.month.hits
  monthHits.value.h5.value = data.month.h5_hits
  monthHits.value.total.value = data.month.hits + data.month.h5_hits
}
getDailyHits()
</script>

<style scoped>
.arco-grid.panel {
  margin-bottom: 0;
  padding: 16px 20px 0 20px;
}
.panel-col {
  padding-left: 43px;
  border-right: 1px solid rgb(var(--gray-2));
}
.col-avatar {
  margin-right: 12px;
  background-color: var(--color-fill-2);
}
.up-icon {
  color: rgb(var(--red-6));
}
.unit {
  margin-left: 8px;
  color: rgb(var(--gray-8));
  font-size: 12px;
}
:deep(.panel-border) {
  margin: 4px 0 0 0;
}
</style>
