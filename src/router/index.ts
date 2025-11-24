import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: () => import("@/pages/HomePage.vue"),
  },
  {
    path: "/map",
    name: "map",
    component: () => import("@/pages/MapDisplay.vue"),
  },
  {
    path: "/restaurant",
    children: [
      {
        path: "",
        name: "restaurant",
        component: () =>
          import("@/pages/RestaurantManagement/RestaurantList.vue"),
      },
      {
        path: "add",
        name: "restaurantAdd",
        component: () =>
          import("@/pages/RestaurantManagement/RestaurantAdd.vue"),
      },
      {
        path: "detail/:id",
        name: "restaurantDetail",
        component: () =>
          import("@/pages/RestaurantManagement/RestaurantDetail.vue"),
      },
    ],
  },
  {
    path: "/dashboard",
    name: "dashboard",
    component: () => import("@/pages/DashboardStatistics.vue"),
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
