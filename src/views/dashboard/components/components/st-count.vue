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
  <div class="mx-auto w-full">
    <div class="block lg:grid lg:grid-cols-4 lg:gap-1">
      <a-card
        style="height: 65px;"
        class="mt-3 rounded-sm"
        :body-style="{ padding: 0, height: '65px' }"
        :bordered="false"
        hoverable
      >
        <div class="h-full flex justify-between">
          <div class="en-title bg-blue-600">
            NU
          </div>
          <div class="ml-3.5 w-full flex items-center justify-between">
            用户统计
            <a-space size="large" class="mr-3">
              <div class="text-right">
                <div>总数</div>
                <div>100</div>
              </div>
              <div class="text-right">
                <div>新增</div>
                <div><icon-caret-up class="text-green-600" /> 15</div>
              </div>
            </a-space>
          </div>
        </div>
      </a-card>
      <a-card
        style="height: 65px;"
        class="mt-3 rounded-sm lg:ml-2"
        :body-style="{ padding: 0, height: '65px' }"
        :bordered="false"
        hoverable
      >
        <div class="h-full flex justify-between">
          <div class="en-title bg-red-600">
            NA
          </div>
          <div class="ml-3.5 w-full flex items-center justify-between">
            附件统计
            <a-space size="large" class="mr-3">
              <div class="text-right">
                <div>总数</div>
                <div>100</div>
              </div>
              <div class="text-right">
                <div>新增</div>
                <div><icon-caret-down class="text-red-600" /> 15</div>
              </div>
            </a-space>
          </div>
        </div>
      </a-card>
      <a-card
        style="height: 65px;"
        class="mt-3 rounded-sm lg:ml-2"
        :body-style="{ padding: 0, height: '65px' }"
        :bordered="false"
        hoverable
      >
        <div class="h-full flex justify-between">
          <div class="en-title bg-pink-600">
            LC
          </div>
          <div class="ml-3.5 w-full flex items-center justify-between">
            登录统计
            <a-space size="large" class="mr-3">
              <div class="text-right">
                <div>总数</div>
                <div>100</div>
              </div>
              <div class="text-right">
                <div>新增</div>
                <div><icon-caret-down class="text-red-600" /> 15</div>
              </div>
            </a-space>
          </div>
        </div>
      </a-card>
      <a-card
        style="height: 65px;"
        class="mt-3 rounded-sm lg:ml-2"
        :body-style="{ padding: 0, height: '65px' }"
        :bordered="false"
        hoverable
      >
        <div class="h-full flex justify-between">
          <div class="en-title bg-green-600">
            OC
          </div>
          <div class="ml-3.5 w-full flex items-center justify-between">
            操作统计
            <a-space size="large" class="mr-3">
              <div class="text-right">
                <div>总数</div>
                <div>100</div>
              </div>
              <div class="text-right">
                <div>新增</div>
                <div><icon-caret-up class="text-green-600" /> 15</div>
              </div>
            </a-space>
          </div>
        </div>
      </a-card>
    </div>
  </div>
</template>

<style scoped>
.en-title {
  width: 75px;
  color: #fff;
  text-align: center;
  line-height: 65px;
  font-weight: bold;
  font-size: 1.3em;

  border-radius: 2px 0 0 2px;
}
</style>
