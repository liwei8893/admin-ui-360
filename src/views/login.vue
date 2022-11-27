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
  <div class="bg-gray-200 login-container">
    <div class="mx-auto flex h-full items-center justify-between login-width">
      <div class="mx-auto hidden w-6/12 rounded-l bg-blue-50 pr-5 pl-5 left-panel md:block">
        <div class="logo">
          <img src="/logo.svg" width="45" alt=""><span>HGYKAdmin</span>
        </div>
        <div class="flex justify-end slogan">
          <span>---- {{ $t('sys.login.slogan') }}</span>
        </div>
      </div>

      <div class="md:w-6/12 w-11/12 md:rounded-r mx-auto pl-5 pr-5 pb-10 bg-white h-[433px]">
        <h2 class="mt-10 mb-10 pb-0 text-3xl">
          {{ $t('sys.login.title') }}
        </h2>
        <a-form :model="form" @submit="handleSubmit">
          <a-form-item
            field="username"
            :hide-label="true"
            :rules="[{ required: true, message: $t('sys.login.usernameNotice') }]"
          >
            <a-input
              v-model="form.username"
              class="w-full"
              size="large"
              :placeholder="$t('sys.login.username')"
              allow-clear
            >
              <template #prefix>
                <icon-user />
              </template>
            </a-input>
          </a-form-item>

          <a-form-item
            field="password"
            :hide-label="true"
            :rules="[{ required: true, message: $t('sys.login.passwordNotice') }]"
          >
            <a-input-password v-model="form.password" :placeholder="$t('sys.login.password')" size="large" allow-clear>
              <template #prefix>
                <icon-lock />
              </template>
            </a-input-password>
          </a-form-item>

          <a-form-item :hide-label="true" class="mt-5">
            <a-button html-type="submit" type="primary" long size="large" :loading="loading">
              {{ $t('sys.login.loginBtn') }}
            </a-button>
          </a-form-item>

          <!--          <a-divider orientation="center">{{ $t('sys.login.otherLoginType') }}</a-divider> -->
          <!--          <div class="mx-auto flex w-3/4 items-stretch justify-around pt-2"> -->
          <!--            <a-avatar class="other-login wechat"><icon-wechat /></a-avatar> -->
          <!--            <a-avatar class="other-login alipay"><icon-alipay-circle /></a-avatar> -->
          <!--            <a-avatar class="other-login qq"><icon-qq /></a-avatar> -->
          <!--            <a-avatar class="other-login weibo"><icon-weibo /></a-avatar> -->
          <!--          </div> -->
        </a-form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/store'

const router = useRouter()
const route = useRoute()

const loading = ref(false)
const form = reactive({ username: '', password: '' })

const userStore = useUserStore()

const redirect = route.query.redirect ? route.query.redirect : '/'

const handleSubmit = async ({ values, errors }) => {
  if (loading.value)
    return

  loading.value = true
  if (!errors) {
    const result = await userStore.login(form)
    if (!result) {
      loading.value = false
      return
    }
    await router.push(redirect as string)
  }
  loading.value = false
}
</script>

<script lang="ts">
export default { name: 'Login' }
</script>

<style scoped lang="less">
.login-container {
  width: 100%;
  height: 100%;
  position: absolute;

  .login-width {
    max-width: 950px;
  }

  .left-panel {
    height: 433px;
    background-image: url(@/assets/login_picture.svg);
    background-repeat: no-repeat;
    background-position: center 60px;
    background-size: contain;
  }

  .logo {
    display: flex;
    margin-top: 20px;
    color: #333;
    span {
      font-size: 28px;
      margin-left: 15px;
      color: rgb(var(--primary-6));
    }
  }
  .slogan {
    font-size: 16px;
    line-height: 50px;
  }

  :deep(.arco-input-append) {
    padding: 0 !important;
  }

  .other-login {
    cursor: pointer;
  }

  .qq:hover,
  .alipay:hover {
    background: #165dff;
  }
  .wechat:hover {
    background: #0f9c02;
  }

  .weibo:hover {
    background: #f3ce2b;
  }
}
</style>
