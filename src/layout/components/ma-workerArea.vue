<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<script setup lang="ts">
import { useAppStore, useKeepAliveStore } from '@/store'
import IframeView from './components/iframe-view.vue'

const appStore = useAppStore()
const keepStore = useKeepAliveStore()
</script>

<template>
  <a-layout-content class="customer-scrollbar work-area relative">
    <div :class="{ 'p-3': $route.path.indexOf('maIframe') === -1 }" class="h-full">
      <router-view v-slot="{ Component }">
        <transition :name="appStore.animation" mode="out-in">
          <keep-alive :include="keepStore.keepAlives">
            <component :is="Component" v-if="keepStore.show" :key="$route.fullPath" />
          </keep-alive>
        </transition>
      </router-view>
      <IframeView />
    </div>
  </a-layout-content>
</template>
