<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();

interface navItem {
  route: string;
  label: string;
}

const itemRenderConfig: navItem[] = [
  { route: "map", label: "地圖展示" },
  { route: "restaurant", label: "餐廳管理" },
  { route: "dashboard", label: "數據統計" },
];

const handleLogoClick = (): void => {
  router.push({ name: "home" });
};
</script>

<template>
  <div class="nav-items">
    <img
      src="/logo.svg"
      alt="navbar logo"
      class="nav-items__logo"
      @click="handleLogoClick()"
    />

    <ul class="nav-items__item">
      <li v-for="item of itemRenderConfig" :key="item.route">
        <RouterLink :to="{ name: item.route }">{{ item.label }}</RouterLink>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.nav-items {
  flex: 1;
  display: flex;

  &__logo {
    cursor: pointer;
    -webkit-user-drag: none; /* 禁止拖曳圖片 */
  }

  &__item {
    list-style-type: none;
    display: flex;
    align-items: center;
    gap: 3rem;

    li:hover {
      color: #0b57d0;
    }
  }
}

@media (max-width: 1300px) {
  .nav-items__item {
    display: none;
  }
}
</style>
