<script setup lang="ts">
import type { PayLink } from '@/api/pay/typing.ts'

const form = defineModel<Partial<PayLink>>('form')
const imgOpt = computed(() => form.value?.image || [])
const viewConfig = computed(() => form.value?.view_config)

function onShowAction() {

}
</script>

<template>
  <div class="relative h-[750px] w-[375px] overflow-hidden rounded-2xl shadow-2xl">
    <header>
      1
    </header>
    <main class="">
      <div v-for="(img, idx) in imgOpt" :key="idx">
        <img w-full :src="img" alt="">
      </div>
    </main>
    <footer class="absolute bottom-0 h-[50px] w-full flex items-center bg-white">
      <span class="pl-2 text-2xl text-red-500 font-bold">￥{{ form?.price ?? 0 }}</span>
      <div
        class="w-full flex flex-1 items-center px-4"
        :class="{
          'justify-start': viewConfig?.btnAlign === 'left',
          'justify-center': viewConfig?.btnAlign === 'center',
          'justify-end': viewConfig?.btnAlign === 'right',
        }"
      >
        <div :style="{ backgroundColor: viewConfig?.btnColor }" class="cursor-pointer rounded px-8 py-1" @click="onShowAction">
          <span class="select-none text-[16px] text-white">{{ viewConfig?.btnText }}</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>

</style>
