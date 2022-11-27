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
  <a-layout-content class="work-area customer-scrollbar relative">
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

<script setup lang="ts">
import IframeView from './components/iframe-view.vue'
import { useAppStore, useKeepAliveStore } from '@/store'

const appStore = useAppStore()
const keepStore = useKeepAliveStore()
</script>
