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
import config from '@/../package.json'

function openPage(url = '') {
  window.open(url)
}
</script>

<template>
  <div class="ma-content-block ml-0 mt-3 w-full rounded-sm p-3 lg:ml-3 lg:w-3/12">
    <div class="flex">
      MineAdmin 相关
    </div>
    <div class="mt-3 block lg:grid lg:grid-cols-2 lg:gap-1">
      <a-card class="rounded-sm text-center" :body-style="{ padding: 0 }" :bordered="false">
        <a-button
          type="outline"
          class="w-4/5"
          @click="openPage('https://www.mineadmin.com')"
        >
          官方网站
        </a-button>
      </a-card>
      <a-card class="mt-2 rounded-sm text-center lg:mt-0" :body-style="{ padding: 0 }" :bordered="false">
        <a-button
          type="outline"
          class="w-4/5"
          @click="openPage('https://doc.mineadmin.com')"
        >
          开发文档
        </a-button>
      </a-card>
      <a-card class="mt-2 rounded-sm text-center" :body-style="{ padding: 0 }" :bordered="false">
        <a-button
          type="outline"
          class="w-4/5"
          @click="openPage('https://github.com/kanyxmo/MineAdmin')"
        >
          Github
        </a-button>
      </a-card>
      <a-card class="mt-2 rounded-sm text-center" :body-style="{ padding: 0 }" :bordered="false">
        <a-button
          type="outline"
          class="w-4/5"
          @click="openPage('https://gitee.com/xmo/MineAdmin')"
        >
          Gitee
        </a-button>
      </a-card>
      <a-card class="mt-2 rounded-sm text-center" :body-style="{ padding: 0 }" :bordered="false">
        <a-button
          type="outline"
          class="w-4/5"
          @click="openPage('https://gitee.com/xmo/MineAdmin/releases')"
        >
          更新日志
        </a-button>
      </a-card>
      <a-card class="mt-2 rounded-sm text-center" :body-style="{ padding: 0 }" :bordered="false">
        <a-button
          type="outline"
          class="w-4/5"
          @click="openPage('https://doc.mineadmin.com/faqs/')"
        >
          常见问题
        </a-button>
      </a-card>
    </div>
    <div class="mx-auto mt-3 w-11/12">
      <a-tag class="ml-0.5">
        MineAdmin v{{ config.version }} Release
      </a-tag>
    </div>
  </div>
</template>
