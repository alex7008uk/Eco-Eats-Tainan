<script setup lang="ts">
// components
import NavItems from "@/components/common/navBar/NavItems.vue";
import NavItemsMobile from "@/components/common/navBar/NavItemsMobile.vue";
import NavProfile from "@/components/common/navBar/NavProfile.vue";
</script>

<template>
  <nav class="navbar no-select-drag">
    <NavItemsMobile />
    <NavItems />
    <NavProfile />
  </nav>
</template>

<style>
.navbar {
  /* 設定整個 navbar 的元素都不能被選取文字 */
  user-select: none;
  -webkit-user-select: none; /* Safari */
  -moz-user-select: none; /* Firefox */
  -ms-user-select: none; /* IE10+/Edge */
}
</style>

<style scoped lang="scss">
.navbar {
  width: 100vw;
  height: 3.5rem;
  padding: 0 20rem;
  position: fixed;
  z-index: 999;
  backdrop-filter: blur(5px);
  box-shadow: 0 1px 10px #00000056;
  display: flex;
  gap: 1.125rem;
}

@media (max-width: 1300px) {
  .navbar {
    padding: 0 1.5rem;
  }
}
</style>
