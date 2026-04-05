import Vue from 'vue';
import Router from 'vue-router';
import ProductManagement from '@/views/ProductManagement.vue';

Vue.use(Router);

// 应用使用 hash 路由实现组件之间的跳转
const router = new Router({
  mode: 'hash',
  routes: [
    {
      path: '/',
      name: 'ProductManagement',
      component: ProductManagement
    }
  ]
});

export default router;