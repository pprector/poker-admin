import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/poker/club',
    component: () => import('#/views/poker/club/index.vue'),
    name: 'PokerClub',
    meta: {
      title: '门店管理',
      icon: 'ant-design:shop-outlined',
      hideInMenu: true,
    },
  },
  {
    path: '/poker/club/detail/:id',
    component: () => import('#/views/poker/club/detail.vue'),
    name: 'PokerClubDetail',
    meta: {
      title: '门店详情',
      icon: 'ant-design:info-circle-outlined',
      activePath: '/poker/club',
      hideInMenu: true,
    },
  },
  {
    path: '/poker/club-biz-config',
    component: () => import('#/views/poker/club-biz-config/index.vue'),
    name: 'PokerClubBizConfig',
    meta: {
      title: '经营配置',
      icon: 'ant-design:setting-outlined',
      hideInMenu: true,
    },
  },
  {
    path: '/poker/store-wizard',
    component: () => import('#/views/poker/store-wizard/index.vue'),
    name: 'PokerStoreWizard',
    meta: {
      title: '开店向导',
      icon: 'ant-design:magic-outlined',
      hideInMenu: true,
    },
  },
  {
    path: '/poker/club-user',
    component: () => import('#/views/poker/club-user/index.vue'),
    name: 'PokerClubUser',
    meta: {
      title: '俱乐部用户',
      icon: 'ant-design:user-outlined',
      hideInMenu: true,
    },
  },
  {
    path: '/poker/points-log',
    component: () => import('#/views/poker/points-log/index.vue'),
    name: 'PokerPointsLog',
    meta: {
      title: '积分流水',
      icon: 'ant-design:transaction-outlined',
      hideInMenu: true,
    },
  },
  {
    path: '/poker/recharge-record',
    component: () => import('#/views/poker/recharge-record/index.vue'),
    name: 'PokerRechargeRecord',
    meta: {
      title: '储值记录',
      icon: 'ant-design:wallet-outlined',
      hideInMenu: true,
    },
  },
  {
    path: '/poker/event',
    component: () => import('#/views/poker/event/index.vue'),
    name: 'PokerEvent',
    meta: {
      title: '赛事活动',
      icon: 'ant-design:trophy-outlined',
      hideInMenu: true,
    },
  },
  {
    path: '/poker/event/detail/:id',
    component: () => import('#/views/poker/event/detail.vue'),
    name: 'PokerEventDetail',
    meta: {
      title: '活动详情',
      icon: 'ant-design:info-circle-outlined',
      activePath: '/poker/event',
      hideInMenu: true,
    },
  },
];

export default routes;
