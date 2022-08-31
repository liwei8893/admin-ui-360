<template>
  <div>{{ props.userInfo.mobile }}</div>
</template>

<script lang="ts">
export default {
  name: 'QuestionRecord',
}
</script>

<script lang="ts" setup>
const props = defineProps({ userInfo: { type: Object } })
</script>

<style scoped></style>
