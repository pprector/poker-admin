<template>
  <Page :auto-load="false">
    <PageHeader>
      <template #title>
        <div class="flex items-center gap-2">
          <span>门店管理</span>
        </div>
      </template>
      <template #description>
        管理所有门店的基础信息、主题配置和运营状态
      </template>
    </PageHeader>
    <PageContent>
      <Grid table-title="门店列表">
        <template #toolbar-tools>
          <TableAction
            :actions="[
              {
                label: '新增门店',
                type: 'primary',
                icon: ACTION_ICON.ADD,
                auth: ['club:create'],
                onClick: handleCreate,
              },
            ]"
          />
        </template>
        <template #status="{ row }">
          <Tag :color="row.status === 1 ? 'success' : 'error'">
            {{ row.status === 1 ? '正常' : '下线' }}
          </Tag>
        </template>
        <template #actions="{ row }">
          <TableAction
            :actions="[
              {
                label: '编辑',
                type: 'link',
                icon: ACTION_ICON.EDIT,
                auth: ['club:update'],
                onClick: handleEdit.bind(null, row),
              },
              {
                label: '详情',
                type: 'link',
                icon: ACTION_ICON.VIEW,
                onClick: handleDetail.bind(null, row),
              },
              {
                label: '删除',
                type: 'link',
                danger: true,
                icon: ACTION_ICON.DELETE,
                auth: ['club:delete'],
                popConfirm: {
                  title: '确认删除该门店？',
                  confirm: handleDelete.bind(null, row),
                },
              },
            ]"
          />
        </template>
      </Grid>
      <ClubFormModal @success="handleReload" />
    </PageContent>
  </Page>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useVbenModal } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

import { ACTION_ICON, TableAction, useVbenVxeGrid } from '#/adapter/vxe-table';
import ClubFormModal from './modules/form.vue';

import { getClubPage, deleteClub } from '#/api/poker/club';

const [FormModal, formModalApi] = useVbenModal({
  connectedComponent: ClubFormModal,
  destroyOnClose: true,
});

function handleCreate() {
  formModalApi.setData(null).open();
}

function handleEdit(row: any) {
  formModalApi.setData(row).open();
}

function handleDetail(row: any) {
  const { push } = useRouter();
  push(`/poker/club/detail/${row.id}`);
}

async function handleDelete(row: any) {
  await deleteClub(row.id);
  handleReload();
}

function handleReload() {
  gridApi.query();
}

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions: {
    schema: [
      {
        fieldName: 'name',
        label: '门店名称',
        component: 'Input',
        componentProps: { allowClear: true, placeholder: '请输入门店名称' },
      },
      {
        fieldName: 'status',
        label: '状态',
        component: 'Select',
        componentProps: {
          options: [
            { label: '正常', value: 1 },
            { label: '下线', value: 0 },
          ],
          allowClear: true,
          placeholder: '请选择状态',
        },
      },
    ],
  },
  gridOptions: {
    columns: [
      { field: 'id', title: '编号', width: 80 },
      { field: 'name', title: '门店名称', minWidth: 150 },
      { field: 'address', title: '地址', minWidth: 200 },
      { field: 'phone', title: '联系电话', width: 140 },
      {
        field: 'status',
        title: '状态',
        width: 100,
        slots: { default: 'status' },
      },
      { field: 'createTime', title: '创建时间', width: 180 },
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
          return await getClubPage({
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
