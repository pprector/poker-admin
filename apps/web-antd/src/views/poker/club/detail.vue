<template>
  <Page :auto-load="false">
    <PageHeader>
      <template #title>
        <div class="flex items-center gap-2">
          <span>门店详情</span>
        </div>
      </template>
      <template #description>
        查看门店完整信息
      </template>
    </PageHeader>
    <PageContent>
      <Tabs v-model:activeKey="activeTab">
        <TabPane key="info" tab="基本信息">
          <VbenDescription :data="descriptionData" />
        </TabPane>
        <TabPane key="members" tab="成员列表">
          <MemberGrid>
            <template #role="{ row }">
              <Tag :color="roleColorMap[row.role] || 'default'">
                {{ roleLabelMap[row.role] || row.role }}
              </Tag>
            </template>
            <template #status="{ row }">
              <Tag :color="row.status === 1 ? 'success' : 'default'">
                {{ row.status === 1 ? '正常' : '禁用' }}
              </Tag>
            </template>
          </MemberGrid>
        </TabPane>
      </Tabs>
    </PageContent>
  </Page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useVbenDescription } from '@vben/common-ui';
import { $t } from '@vben/locales';

import { Tag, Tabs, TabPane } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';

import { getClub } from '#/api/poker/club';
import { getClubUsersByClub } from '#/api/poker/club-user';

const route = useRoute();
const clubId = Number(route.params.id);

const activeTab = ref('info');
const detailData = ref<any>({});

const roleLabelMap: Record<string, string> = {
  PLAYER: '玩家',
  OPERATOR: '经营者',
  ADMIN: '管理员',
};

const roleColorMap: Record<string, string> = {
  PLAYER: 'blue',
  OPERATOR: 'green',
  ADMIN: 'red',
};

const [Description, descriptionData] = useVbenDescription({
  schema: [
    { field: 'id', label: '编号', span: 6 },
    { field: 'name', label: '门店名称', span: 6 },
    { field: 'address', label: '地址', span: 12 },
    { field: 'phone', label: '联系电话', span: 6 },
    { field: 'openHours', label: '营业时间', span: 6 },
    {
      field: 'status',
      label: '状态',
      span: 6,
      formatter: (val: number) => (val === 1 ? '正常' : '下线'),
    },
    { field: 'introText', label: '门店介绍', span: 12 },
    { field: 'themeTemplate', label: '主题模板', span: 6 },
    { field: 'themeColor', label: '主题主色', span: 6 },
    { field: 'createTime', label: '创建时间', span: 6 },
  ],
  data: detailData,
});

const [MemberGrid] = useVbenVxeGrid({
  gridOptions: {
    columns: [
      { field: 'id', title: '编号', width: 80 },
      { field: 'nickname', title: '昵称', width: 120 },
      { field: 'phone', title: '手机号', width: 130 },
      {
        field: 'role',
        title: '角色',
        width: 100,
        slots: { default: 'role' },
      },
      { field: 'currentPoints', title: '当前积分', width: 100 },
      { field: 'totalRecharge', title: '累计充值', width: 110 },
      { field: 'visitCount', title: '访问次数', width: 100 },
      {
        field: 'status',
        title: '状态',
        width: 80,
        slots: { default: 'status' },
      },
      { field: 'createTime', title: '创建时间', width: 180 },
    ],
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async () => {
          const list = await getClubUsersByClub(clubId);
          return { items: list, total: list.length };
        },
      },
    },
    rowConfig: {
      keyField: 'id',
      isHover: true,
    },
    toolbarConfig: {
      refresh: true,
    },
  },
});

onMounted(async () => {
  const res = await getClub(clubId);
  detailData.value = res;
});
</script>
