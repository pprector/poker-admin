<template>
  <Page :auto-load="false">
    <PageHeader>
      <template #title>
        <div class="flex items-center gap-2">
          <span>储值记录</span>
        </div>
      </template>
      <template #description>
        查看门店会员的储值记录和到账确认
      </template>
    </PageHeader>
    <PageContent>
      <Grid table-title="储值记录列表">
        <template #toolbar-tools>
          <TableAction
            :actions="[
              {
                label: '创建储值',
                type: 'primary',
                icon: ACTION_ICON.ADD,
                auth: ['recharge:create'],
                onClick: handleCreate,
              },
            ]"
          />
        </template>
        <template #paymentMethod="{ row }">
          <Tag :color="paymentMethodColors[row.paymentMethod] || 'default'">
            {{ paymentMethodLabels[row.paymentMethod] || row.paymentMethod }}
          </Tag>
        </template>
        <template #status="{ row }">
          <Tag :color="statusColors[row.status] || 'default'">
            {{ statusLabels[row.status] || row.status }}
          </Tag>
        </template>
        <template #actions="{ row }">
          <TableAction
            :actions="[
              {
                label: '确认到账',
                type: 'link',
                auth: ['recharge:update'],
                popConfirm: {
                  title: '确认该笔储值已到账？',
                  confirm: handleConfirm.bind(null, row),
                },
                visible: row.status === 'PENDING',
              },
            ]"
          />
        </template>
      </Grid>
      <RechargeRecordFormModal @success="handleReload" />
    </PageContent>
  </Page>
</template>

<script setup lang="ts">
import { useVbenModal } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

import { ACTION_ICON, TableAction, useVbenVxeGrid } from '#/adapter/vxe-table';
import RechargeRecordFormModal from './modules/form.vue';

import { getRechargeRecordPage, confirmRecharge } from '#/api/poker/recharge-record';

const paymentMethodLabels: Record<string, string> = {
  CASH: '现金',
  WECHAT: '微信',
  ALIPAY: '支付宝',
  TRANSFER: '转账',
};

const paymentMethodColors: Record<string, string> = {
  CASH: 'green',
  WECHAT: 'cyan',
  ALIPAY: 'blue',
  TRANSFER: 'orange',
};

const statusLabels: Record<string, string> = {
  PENDING: '待确认',
  CONFIRMED: '已确认',
  CANCELLED: '已取消',
};

const statusColors: Record<string, string> = {
  PENDING: 'orange',
  CONFIRMED: 'success',
  CANCELLED: 'default',
};

const [FormModal, formModalApi] = useVbenModal({
  connectedComponent: RechargeRecordFormModal,
  destroyOnClose: true,
});

function handleCreate() {
  formModalApi.setData(null).open();
}

async function handleConfirm(row: any) {
  await confirmRecharge(row.id);
  handleReload();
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
        fieldName: 'status',
        label: '状态',
        component: 'Select',
        componentProps: {
          options: [
            { label: '待确认', value: 'PENDING' },
            { label: '已确认', value: 'CONFIRMED' },
            { label: '已取消', value: 'CANCELLED' },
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
      { field: 'clubId', title: '门店编号', width: 100 },
      { field: 'userId', title: '用户编号', width: 100 },
      { field: 'amount', title: '储值金额', width: 120 },
      { field: 'bonusAmount', title: '赠送金额', width: 100 },
      { field: 'actualAmount', title: '实际到账', width: 100 },
      { field: 'pointsAwarded', title: '赠送积分', width: 100 },
      {
        field: 'paymentMethod',
        title: '支付方式',
        width: 100,
        slots: { default: 'paymentMethod' },
      },
      {
        field: 'status',
        title: '状态',
        width: 100,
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
          return await getRechargeRecordPage({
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
