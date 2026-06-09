<template>
  <Page :auto-load="false">
    <PageHeader>
      <template #title>
        <div class="flex items-center gap-2">
          <span>经营配置</span>
        </div>
      </template>
      <template #description>
        管理经营模式、积分规则、储值策略等配置
      </template>
    </PageHeader>
    <PageContent>
      <Grid table-title="经营配置列表">
        <template #toolbar-tools>
          <TableAction
            :actions="[
              {
                label: '添加配置',
                type: 'primary',
                icon: ACTION_ICON.ADD,
                auth: ['club-biz-config:create'],
                onClick: handleCreate,
              },
            ]"
          />
        </template>
        <template #templateName="{ row }">
          <Tag :color="'blue'">
            {{ labels[row.templateName] || row.templateName }}
          </Tag>
        </template>
        <template #consumePointsEnabled="{ row }">
          <Tag :color="row.consumePointsEnabled === 1 ? 'success' : 'default'">
            {{ row.consumePointsEnabled === 1 ? '开启' : '关闭' }}
          </Tag>
        </template>
        <template #eventPointsEnabled="{ row }">
          <Tag :color="row.eventPointsEnabled === 1 ? 'success' : 'default'">
            {{ row.eventPointsEnabled === 1 ? '开启' : '关闭' }}
          </Tag>
        </template>
        <template #rechargeEnabled="{ row }">
          <Tag :color="row.rechargeEnabled === 1 ? 'success' : 'default'">
            {{ row.rechargeEnabled === 1 ? '开启' : '关闭' }}
          </Tag>
        </template>
        <template #actions="{ row }">
          <TableAction
            :actions="[
              {
                label: '编辑',
                type: 'link',
                icon: ACTION_ICON.EDIT,
                auth: ['club-biz-config:update'],
                onClick: handleEdit.bind(null, row),
              },
              {
                label: '删除',
                type: 'link',
                danger: true,
                icon: ACTION_ICON.DELETE,
                auth: ['club-biz-config:delete'],
                popConfirm: {
                  title: '确认删除该经营配置？',
                  confirm: handleDelete.bind(null, row),
                },
              },
            ]"
          />
        </template>
      </Grid>
      <BizConfigFormModal @success="handleReload" />
    </PageContent>
  </Page>
</template>

<script setup lang="ts">
import { useVbenModal } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

import { ACTION_ICON, TableAction, useVbenVxeGrid } from '#/adapter/vxe-table';
import BizConfigFormModal from './modules/form.vue';

import { getBizConfigPage, deleteBizConfig } from '#/api/poker/club-biz-config';

const labels: Record<string, string> = {
  social_light: '社交轻量',
  recharge_boost: '储值加速',
};

const [FormModal, formModalApi] = useVbenModal({
  connectedComponent: BizConfigFormModal,
  destroyOnClose: true,
});

function handleCreate() {
  formModalApi.setData(null).open();
}

function handleEdit(row: any) {
  formModalApi.setData(row).open();
}

async function handleDelete(row: any) {
  await deleteBizConfig(row.id);
  handleReload();
}

function handleReload() {
  gridApi.query();
}

const [Grid, gridApi] = useVbenVxeGrid({
  gridOptions: {
    columns: [
      { field: 'id', title: '配置编号', width: 100 },
      { field: 'clubId', title: '门店编号', width: 100 },
      {
        field: 'templateName',
        title: '经营模板',
        width: 140,
        slots: { default: 'templateName' },
      },
      {
        field: 'consumePointsEnabled',
        title: '消费积分',
        width: 100,
        slots: { default: 'consumePointsEnabled' },
      },
      {
        field: 'eventPointsEnabled',
        title: '赛事积分',
        width: 100,
        slots: { default: 'eventPointsEnabled' },
      },
      {
        field: 'rechargeEnabled',
        title: '储值',
        width: 80,
        slots: { default: 'rechargeEnabled' },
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
        query: async ({ page }, formValues) => {
          return await getBizConfigPage({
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
