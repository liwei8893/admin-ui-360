<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<script setup>
import { useResizeObserver } from '@vueuse/core'

import MaWorkerArea from '../ma-workerArea.vue'
import MaColumnsHeader from './ma-columns-header.vue'
import MaColumnsMenu from './ma-columns-menu.vue'

const el = useTemplateRef('layoutColumnsLeftPanel')
const containerWidth = ref(0)
useResizeObserver(el, (entries) => {
  containerWidth.value = entries[0].contentRect.width
})
</script>

<template>
  <a-layout-content class="layout flex! justify-between">
    <div id="layout-columns-left-panel" ref="layoutColumnsLeftPanel" class="layout-columns-left-panel hidden justify-between lg:flex">
      <MaColumnsMenu />
    </div>

    <div :style="`width: calc(100% - ${containerWidth}px)`" class="layout-columns-right-panel flex flex-col">
      <MaColumnsHeader />
      <MaWorkerArea />
    </div>
  </a-layout-content>
</template>
