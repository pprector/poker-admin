<template>
  <Page :auto-load="false">
    <PageHeader>
      <template #title>
        <div class="flex items-center gap-2">
          <span>活动详情</span>
        </div>
      </template>
      <template #description>
        查看活动完整信息、报名管理和比赛结果
      </template>
    </PageHeader>
    <PageContent>
      <Tabs v-model:activeKey="activeTab">
        <TabPane key="info" tab="基本信息">
          <VbenDescription :data="descriptionData" />
        </TabPane>
        <TabPane key="registrations" tab="报名管理">
          <RegistrationGrid>
            <template #status="{ row }">
              <Tag :color="regStatusColors[row.status] || 'default'">
                {{ regStatusLabels[row.status] || row.status }}
              </Tag>
            </template>
            <template #actions="{ row }">
              <TableAction
                :actions="[
                  {
                    label: '取消报名',
                    type: 'link',
                    danger: true,
                    auth: ['event:cancel-registration'],
                    popConfirm: {
                      title: '确认取消该报名？',
                      confirm: handleCancelRegistration.bind(null, row),
                    },
                  },
                ]"
              />
            </template>
          </RegistrationGrid>
        </TabPane>
        <TabPane key="results" tab="比赛结果">
          <ResultGrid>
            <template #toolbar-tools>
              <TableAction
                :actions="[
                  {
                    label: '录入结果',
                    type: 'primary',
                    icon: ACTION_ICON.ADD,
                    auth: ['event:finalize-results'],
                    onClick: handleFinalizeResults,
                  },
                ]"
              />
            </template>
          </ResultGrid>
        </TabPane>
      </Tabs>
    </PageContent>
  </Page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useVbenDescription } from '@vben/common-ui';

import { Tag, Tabs, TabPane } from 'ant-design-vue';

import { ACTION_ICON, TableAction, useVbenVxeGrid } from '#/adapter/vxe-table';

import { getEvent, getRegistrations, cancelRegistration } from '#/api/poker/event';

const route = useRoute();
const eventId = Number(route.params.id);

const activeTab = ref('info');
const detailData = ref<any>({});

const regStatusLabels: Record<string, string> = {
  PENDING: '待确认',
  CONFIRMED: '已确认',
  CANCELLED: '已取消',
};

const regStatusColors: Record<string, string> = {
  PENDING: 'default',
  CONFIRMED: 'success',
  CANCELLED: 'error',
};

const [Description, descriptionData] = useVbenDescription({
  schema: [
    { field: 'id', label: '编号', span: 6 },
    { field: 'clubId', label: '门店编号', span: 6 },
    { field: 'title', label: '活动名称', span: 12 },
    {
      field: 'type',
      label: '活动类型',
      span: 6,
      formatter: (val: string) => (val === 'TOURNAMENT' ? '锦标赛' : val === 'SOCIAL' ? '社交局' : val),
    },
    {
      field: 'status',
      label: '状态',
      span: 6,
      formatter: (val: string) => {
        const map: Record<string, string> = { DRAFT: '草稿', OPEN: '报名中', ONGOING: '进行中', FINISHED: '已结束', CANCELLED: '已取消' };
        return map[val] || val;
      },
    },
    { field: 'description', label: '活动描述', span: 12 },
    { field: 'startTime', label: '开始时间', span: 6 },
    { field: 'endTime', label: '结束时间', span: 6 },
    { field: 'registrationDeadline', label: '报名截止时间', span: 6 },
    { field: 'maxPlayers', label: '最大参赛人数', span: 6 },
    { field: 'minPlayers', label: '最小参赛人数', span: 6 },
    { field: 'currentPlayers', label: '当前参赛人数', span: 6 },
    { field: 'entryFee', label: '报名费', span: 6 },
    { field: 'entryPoints', label: '报名所需积分', span: 6 },
    { field: 'prizePool', label: '奖池金额', span: 6 },
    { field: 'prizeDistribution', label: '奖金分配', span: 12 },
    { field: 'blindStructure', label: '盲注结构', span: 12 },
    { field: 'levelDuration', label: '级别时长(分钟)', span: 6 },
    { field: 'coverImage', label: '封面图片', span: 12 },
    { field: 'location', label: '活动地点', span: 12 },
    { field: 'createTime', label: '创建时间', span: 6 },
  ],
  data: detailData,
});

const [RegistrationGrid, registrationGridApi] = useVbenVxeGrid({
  gridOptions: {
    columns: [
      { field: 'id', title: '编号', width: 80 },
      { field: 'userId', title: '用户编号', width: 100 },
      { field: 'seatNumber', title: '座位号', width: 80 },
      { field: 'registrationTime', title: '报名时间', width: 170 },
      {
        field: 'status',
        title: '状态',
        width: 100,
        slots: { default: 'status' },
      },
      {
        title: '操作',
        width: 120,
        fixed: 'right',
        slots: { default: 'actions' },
      },
    ],
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async () => {
          return await getRegistrations({ eventId });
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

const [ResultGrid, resultGridApi] = useVbenVxeGrid({
  gridOptions: {
    columns: [
      { field: 'id', title: '编号', width: 80 },
      { field: 'userId', title: '用户编号', width: 100 },
      { field: 'rank', title: '排名', width: 80 },
      { field: 'prizeAmount', title: '奖金', width: 100 },
      { field: 'pointsEarned', title: '获得积分', width: 100 },
      { field: 'createTime', title: '创建时间', width: 170 },
    ],
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async () => {
          return { list: [], total: 0 };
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

async function handleCancelRegistration(row: any) {
  await cancelRegistration(row.id);
  registrationGridApi.query();
}

function handleFinalizeResults() {
}

onMounted(async () => {
  const res = await getEvent(eventId);
  detailData.value = res;
});
</script>
