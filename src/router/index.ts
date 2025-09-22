import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "Home",
    component: () => import("@/pages/MapDisplay.vue"),
  },
  {
    path: "/restaurant",
    children: [
      {
        path: "",
        name: "restaurantList",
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
