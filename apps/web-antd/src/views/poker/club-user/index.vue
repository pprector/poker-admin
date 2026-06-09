<template>
  <Page :auto-load="false">
    <PageHeader>
      <template #title>
        <div class="flex items-center gap-2">
          <span>俱乐部用户</span>
        </div>
      </template>
      <template #description>
        管理俱乐部用户信息、角色和状态
      </template>
    </PageHeader>
    <PageContent>
      <Grid table-title="俱乐部用户列表">
        <template #toolbar-tools>
          <TableAction
            :actions="[
              {
                label: '添加用户',
                type: 'primary',
                icon: ACTION_ICON.ADD,
                auth: ['club-user:create'],
                onClick: handleCreate,
              },
            ]"
          />
        </template>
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
        <template #actions="{ row }">
          <TableAction
            :actions="[
              {
                label: '编辑',
                type: 'link',
                icon: ACTION_ICON.EDIT,
                auth: ['club-user:update'],
                onClick: handleEdit.bind(null, row),
              },
              {
                label: '删除',
                type: 'link',
                danger: true,
                icon: ACTION_ICON.DELETE,
                auth: ['club-user:delete'],
                popConfirm: {
                  title: '确认删除该俱乐部用户？',
                  confirm: handleDelete.bind(null, row),
                },
              },
            ]"
          />
        </template>
      </Grid>
      <ClubUserFormModal @success="handleReload" />
    </PageContent>
  </Page>
</template>

<script setup lang="ts">
import { useVbenModal } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

import { ACTION_ICON, TableAction, useVbenVxeGrid } from '#/adapter/vxe-table';
import ClubUserFormModal from './modules/form.vue';

import { getClubUserPage, deleteClubUser } from '#/api/poker/club-user';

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

const [FormModal, formModalApi] = useVbenModal({
  connectedComponent: ClubUserFormModal,
  destroyOnClose: true,
});

function handleCreate() {
  formModalApi.setData(null).open();
}

function handleEdit(row: any) {
  formModalApi.setData(row).open();
}

async function handleDelete(row: any) {
  await deleteClubUser(row.id);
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
        query: async ({ page }, formValues) => {
          return await getClubUserPage({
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
