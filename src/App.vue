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
  <a-config-provider :locale="lang">
    <router-view />
  </a-config-provider>
</template>

<script setup lang="ts">
import en from '@arco-design/web-vue/es/locale/lang/en-us'
import cn from '@arco-design/web-vue/es/locale/lang/zh-cn'
import { useAppStore } from './store'

const appStore = useAppStore()
const lang = ref(appStore.language === 'zh_CN' ? cn : en)
document.body.setAttribute('arco-theme', appStore.mode)
document.body.setAttribute('mine-skin', appStore.skin)
</script>
