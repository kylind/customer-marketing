import Vue from 'vue';
import Router from 'vue-router';
import CustomerMarketing from '@/views/index.vue';

Vue.use(Router);

// 应用使用 hash 路由实现组件之间的跳转
const router = new Router({
  mode: 'hash',
  routes: [
    {
      path: '/',
      name: 'CustomerMarketing',
      component: CustomerMarketing
    }
  ]
});

export default router;