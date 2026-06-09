<template>
  <Page :auto-load="false">
    <PageHeader>
      <template #title>
        <div class="flex items-center gap-2">
          <span>赛事活动</span>
        </div>
      </template>
      <template #description>
        管理赛事活动，包括创建、编辑、查看详情等操作
      </template>
    </PageHeader>
    <PageContent>
      <Grid table-title="赛事活动列表">
        <template #toolbar-tools>
          <TableAction
            :actions="[
              {
                label: '创建活动',
                type: 'primary',
                icon: ACTION_ICON.ADD,
                auth: ['event:create'],
                onClick: handleCreate,
              },
            ]"
          />
        </template>
        <template #type="{ row }">
          <Tag :color="row.type === 'TOURNAMENT' ? 'gold' : 'blue'">
            {{ row.type === 'TOURNAMENT' ? '锦标赛' : '社交局' }}
          </Tag>
        </template>
        <template #status="{ row }">
          <Tag :color="statusColors[row.status] || 'default'">
            {{ statusLabels[row.status] || row.status }}
          </Tag>
        </template>
        <template #players="{ row }">
          {{ row.currentPlayers || 0 }} / {{ row.maxPlayers || '-' }}
        </template>
        <template #actions="{ row }">
          <TableAction
            :actions="[
              {
                label: '查看详情',
                type: 'link',
                icon: ACTION_ICON.VIEW,
                onClick: handleView.bind(null, row),
              },
              {
                label: '编辑',
                type: 'link',
                icon: ACTION_ICON.EDIT,
                auth: ['event:update'],
                onClick: handleEdit.bind(null, row),
              },
              {
                label: '删除',
                type: 'link',
                danger: true,
                icon: ACTION_ICON.DELETE,
                auth: ['event:delete'],
                popConfirm: {
                  title: '确认删除该活动？',
                  confirm: handleDelete.bind(null, row),
                },
              },
            ]"
          />
        </template>
      </Grid>
      <EventFormModal @success="handleReload" />
    </PageContent>
  </Page>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useVbenModal } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

import { ACTION_ICON, TableAction, useVbenVxeGrid } from '#/adapter/vxe-table';
import EventFormModal from './modules/event-form.vue';

import { getEventPage, deleteEvent } from '#/api/poker/event';

const router = useRouter();

const statusLabels: Record<string, string> = {
  DRAFT: '草稿',
  OPEN: '报名中',
  ONGOING: '进行中',
  FINISHED: '已结束',
  CANCELLED: '已取消',
};

const statusColors: Record<string, string> = {
  DRAFT: 'default',
  OPEN: 'success',
  ONGOING: 'processing',
  FINISHED: 'purple',
  CANCELLED: 'error',
};

const [FormModal, formModalApi] = useVbenModal({
  connectedComponent: EventFormModal,
  destroyOnClose: true,
});

function handleCreate() {
  formModalApi.setData(null).open();
}

function handleEdit(row: any) {
  formModalApi.setData(row).open();
}

function handleView(row: any) {
  router.push(`/poker/event/detail/${row.id}`);
}

async function handleDelete(row: any) {
  await deleteEvent(row.id);
  handleReload();
}

function handleReload() {
  gridApi.query();
}

const [Grid, gridApi] = useVbenVxeGrid({
  gridOptions: {
    columns: [
      { field: 'id', title: '编号', width: 80 },
      { field: 'clubId', title: '门店编号', width: 100 },
      { field: 'title', title: '活动名称', width: 200 },
      {
        field: 'type',
        title: '活动类型',
        width: 100,
        slots: { default: 'type' },
      },
      {
        field: 'status',
        title: '状态',
        width: 100,
        slots: { default: 'status' },
      },
      { field: 'startTime', title: '开始时间', width: 170 },
      { field: 'endTime', title: '结束时间', width: 170 },
      {
        field: 'currentPlayers',
        title: '参赛人数',
        width: 100,
        slots: { default: 'players' },
      },
      { field: 'entryFee', title: '报名费', width: 100 },
      { field: 'createTime', title: '创建时间', width: 170 },
      {
        title: '操作',
        width: 200,
        fixed: 'right',
        slots: { default: 'actions' },
      },
    ],
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) => {
          return await getEventPage({
            pageNo: page.currentPage,
            pageSize: page.pageSize,
            ...formValues,
          });
        },
      },
    },
    rowConfig: {
      keyField: 'id',
      isHover: true,
    },
    toolbarConfig: {
      refresh: true,
      search: true,
    },
  },
});
</script>
