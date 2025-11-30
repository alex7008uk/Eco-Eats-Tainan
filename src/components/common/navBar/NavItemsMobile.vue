<script setup lang="ts">
import { ref } from "vue";
import type { Component } from "vue";
import { MapLocation, Document, DataLine } from "@element-plus/icons-vue";
import { useRouter } from "vue-router";

const router = useRouter();

const isMenuShow = ref<boolean>(false);

interface MenuItem {
  icon: Component;
  route: string;
  label: string;
}

const itemRenderConfig: MenuItem[] = [
  { icon: MapLocation, route: "map", label: "地圖展示" },
  { icon: Document, route: "restaurant", label: "餐廳管理" },
  { icon: DataLine, route: "dashboard", label: "數據統計" },
];

const handleMenuClick = (): void => {
  isMenuShow.value = !isMenuShow.value;
};

const handleItemClick = (route: string): void => {
  router.push({ name: route });
  isMenuShow.value = false;
};
</script>

<template>
  <div class="nav-items-mobile">
    <el-icon size="1.56rem" @click="handleMenuClick()"><Menu /></el-icon>
  </div>

  <!-- 傳送至外層避免嵌套元素導致樣式出問題 -->
  <Teleport to="body">
    <ul v-if="isMenuShow" class="nav-menu">
      <li
        v-for="item of itemRenderConfig"
        :key="item.route"
        class="nav-menu__item"
        @click="handleItemClick(item.route)"
      >
        <el-icon size="1.25rem"><component :is="item.icon" /></el-icon>
        {{ item.label }}
      </li>
    </ul>
  </Teleport>
</template>

<style scoped lang="scss">
.nav-items-mobile {
  display: none;
  align-items: center;

  .el-icon {
    cursor: pointer;
  }
}

.nav-menu {
  width: 100vw;
  height: calc(100vh - 3.5rem);
  padding: 0;
  position: fixed;
  z-index: 999;
  top: 3.5rem;
  backdrop-filter: blur(1.25rem);
  background: rgba(255, 255, 255, 0.1);

  &__item {
    width: 100%;
    padding: 2rem 3rem;
    font-size: 1.25rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    cursor: pointer;

    &:hover {
      background: rgba(0, 0, 0, 0.4);
      color: rgb(255, 255, 255);
    }
  }
}

@media (max-width: 1300px) {
  .nav-items-mobile {
    display: flex;
  }
}
</style>
