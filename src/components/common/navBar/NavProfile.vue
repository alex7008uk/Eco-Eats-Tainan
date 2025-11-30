<script setup lang="ts"></script>

<template>
  <div class="profile">
    <template v-if="false">
      <span></span>
      <img src="" alt="" />
    </template>

    <template v-if="true">
      <el-icon size="25"><User /></el-icon>
    </template>
  </div>
</template>

<style scoped lang="scss">
.profile {
  display: flex;
  align-items: center;
}

.el-icon {
  border: 1px solid #000000;
  border-radius: 50%;
  cursor: pointer;

  &:hover {
    background-color: rgba(0, 0, 0, 1);
    color: #ffffff;
    opacity: 0.8;
  }
}
</style>
