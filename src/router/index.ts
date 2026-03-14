import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

import MainLayout from '@/layouts/MainLayout.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';

import LoginPage from '@/pages/LoginPage.vue';
import EventsPage from '@/pages/EventsPage.vue';
import CreateEventPage from '@/pages/CreateEventPage.vue';
import EditEventPage from '@/pages/EditEventPage.vue';
import AgentChatsPage from '@/pages/AgentChatsPage.vue';
import PasswordResetRequestPage from '@/pages/PasswordResetRequestPage.vue';
import ResetPasswordPage from '@/pages/ResetPasswordPage.vue';
import { useAuthStore } from '@/stores/auth';
import pinia from '@/stores';
import HelpDeskPage from '@/pages/HelpDeskPage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        redirect: '/events'
      },
      {
        path: 'events',
        name: 'events',
        component: EventsPage,
        meta: { requiresAuth: true }
      },
      {
        path: 'events/create',
        name: 'create-event',
        component: CreateEventPage,
        meta: { requiresAuth: true }
      },
      {
        path: 'events/:id/edit',
        name: 'edit-event',
        component: EditEventPage,
        meta: { requiresAuth: true }
      },
      {
        path: 'help-desk',
        name: 'help-desk',
        component: HelpDeskPage,
        meta: { requiresAuth: true }
      }
    ]
  },
  {
    path: '/login',
    component: AuthLayout,
    children: [
      {
        path: '',
        name: 'login',
        component: LoginPage
      }
    ]
  },
  {
    path: '/password-reset-request',
    component: AuthLayout,
    children: [
      {
        path: '',
        name: 'password-reset-request',
        component: PasswordResetRequestPage
      }
    ]
  },
  {
    path: '/reset-password',
    component: AuthLayout,
    children: [
      {
        path: '',
        name: 'reset-password',
        component: ResetPasswordPage
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/events'
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore(pinia);

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ path: '/login', query: { redirect: to.fullPath } });
    return;
  }

  next();
});

export default router;

