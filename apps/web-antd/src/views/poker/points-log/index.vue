<template>
  <Page :auto-load="false">
    <PageHeader>
      <template #title>
        <div class="flex items-center gap-2">
          <span>积分流水</span>
        </div>
      </template>
      <template #description>
        查看门店会员的积分变动记录
      </template>
    </PageHeader>
    <PageContent>
      <Grid table-title="积分流水列表">
        <template #toolbar-tools>
          <TableAction
            :actions="[
              {
                label: '积分调整',
                type: 'primary',
                icon: ACTION_ICON.ADD,
                auth: ['points-log:create'],
                onClick: handleCreate,
              },
            ]"
          />
        </template>
        <template #type="{ row }">
          <Tag :color="typeColors[row.type] || 'default'">
            {{ typeLabels[row.type] || row.type }}
          </Tag>
        </template>
        <template #amount="{ row }">
          <span :class="row.amount >= 0 ? 'text-green-600' : 'text-red-600'">
            {{ row.amount >= 0 ? '+' : '' }}{{ row.amount }}
          </span>
        </template>
      </Grid>
      <PointsLogFormModal @success="handleReload" />
    </PageContent>
  </Page>
</template>

<script setup lang="ts">
import { useVbenModal } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

import { ACTION_ICON, TableAction, useVbenVxeGrid } from '#/adapter/vxe-table';
import PointsLogFormModal from './modules/form.vue';

import { getPointsLogPage } from '#/api/poker/points-log';

const typeLabels: Record<string, string> = {
  CONSUME: '消费',
  EVENT: '赛事',
  RECHARGE: '储值',
  EXCHANGE: '兑换',
  DEDUCT: '抵扣',
  CHECKIN: '签到',
  BONUS: '赠送',
  ADMIN: '调整',
};

const typeColors: Record<string, string> = {
  CONSUME: 'orange',
  EVENT: 'blue',
  RECHARGE: 'green',
  EXCHANGE: 'purple',
  DEDUCT: 'red',
  CHECKIN: 'cyan',
  BONUS: 'gold',
  ADMIN: 'geekblue',
};

const [FormModal, formModalApi] = useVbenModal({
  connectedComponent: PointsLogFormModal,
  destroyOnClose: true,
});

function handleCreate() {
  formModalApi.setData(null).open();
}

function handleReload() {
  gridApi.query();
}

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions: {
    schema: [
      {
        fieldName: 'clubId',
        label: '门店编号',
        component: 'Input',
        componentProps: { allowClear: true, placeholder: '请输入门店编号' },
      },
      {
        fieldName: 'userId',
        label: '用户编号',
        component: 'Input',
        componentProps: { allowClear: true, placeholder: '请输入用户编号' },
      },
      {
        fieldName: 'type',
        label: '类型',
        component: 'Select',
        componentProps: {
          options: [
            { label: '消费', value: 'CONSUME' },
            { label: '赛事', value: 'EVENT' },
            { label: '储值', value: 'RECHARGE' },
            { label: '兑换', value: 'EXCHANGE' },
            { label: '抵扣', value: 'DEDUCT' },
            { label: '签到', value: 'CHECKIN' },
            { label: '赠送', value: 'BONUS' },
            { label: '调整', value: 'ADMIN' },
          ],
          allowClear: true,
          placeholder: '请选择类型',
        },
      },
    ],
  },
  gridOptions: {
    columns: [
      { field: 'id', title: '编号', width: 80 },
      { field: 'clubId', title: '门店编号', width: 100 },
      { field: 'userId', title: '用户编号', width: 100 },
      {
        field: 'type',
        title: '类型',
        width: 100,
        slots: { default: 'type' },
      },
      {
        field: 'amount',
        title: '变动数量',
        width: 120,
        slots: { default: 'amount' },
      },
      { field: 'balanceBefore', title: '变动前余额', width: 120 },
      { field: 'balanceAfter', title: '变动后余额', width: 120 },
      { field: 'sourceType', title: '来源类型', width: 100 },
      { field: 'sourceId', title: '来源编号', width: 100 },
      { field: 'remark', title: '备注', minWidth: 150 },
      { field: 'createTime', title: '创建时间', width: 180 },
    ],
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) => {
          return await getPointsLogPage({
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
