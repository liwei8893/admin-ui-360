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
  <a-layout-content class="layout flex justify-between">
    <div id="layout-columns-left-panel" class="layout-columns-left-panel hidden justify-between lg:flex">
      <MaColumnsMenu />
    </div>

    <div :style="`width: calc(100% - ${containerWidth}px)`" class="layout-columns-right-panel flex flex-col">
      <MaColumnsHeader />
      <MaWorkerArea />
    </div>
  </a-layout-content>
</template>

<script setup>
import ResizeObserver from 'resize-observer-polyfill'

import MaWorkerArea from '../ma-workerArea.vue'
import MaColumnsHeader from './ma-columns-header.vue'
import MaColumnsMenu from './ma-columns-menu.vue'

const containerWidth = ref(0)

onMounted(() => {
  const dom = document.getElementById('layout-columns-left-panel')
  const robserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      // 可以通过 判断 entry.target得知当前改变的 Element，分别进行处理。
      switch (entry.target) {
        case dom :
          containerWidth.value = entry.contentRect.width
          break
      }
    }
  })
  robserver.observe(dom)
})
</script>
