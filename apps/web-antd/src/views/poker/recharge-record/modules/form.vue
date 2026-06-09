<template>
  <VbenModal title="创建储值" :width="500">
    <VbenForm :form="form" />
  </VbenModal>
</template>

<script setup lang="ts">
import { useVbenForm, useVbenModal } from '@vben/common-ui';

import { createRechargeRecord } from '#/api/poker/recharge-record';

const emit = defineEmits<{ success: [] }>();

const [Form, formApi] = useVbenForm({
  schema: [
    { field: 'clubId', label: '门店编号', component: 'InputNumber', required: true },
    { field: 'userId', label: '用户编号', component: 'InputNumber', required: true },
    {
      field: 'amount',
      label: '储值金额',
      component: 'InputNumber',
      required: true,
      componentProps: { min: 0, precision: 2 },
    },
    {
      field: 'bonusAmount',
      label: '赠送金额',
      component: 'InputNumber',
      componentProps: { min: 0, precision: 2 },
    },
    {
      field: 'paymentMethod',
      label: '支付方式',
      component: 'Select',
      required: true,
      componentProps: {
        options: [
          { label: '现金', value: 'CASH' },
          { label: '微信', value: 'WECHAT' },
          { label: '支付宝', value: 'ALIPAY' },
          { label: '转账', value: 'TRANSFER' },
        ],
      },
    },
  ],
  commonConfig: {
    labelWidth: 100,
  },
  actionButtonsReverse: true,
  submitButtonOptions: {
    text: '保存',
  },
  resetButtonOptions: {
    text: '取消',
  },
  submitFunc: async () => {
    await formApi.validate();
    const values = await formApi.getValues();
    await createRechargeRecord(values);
    emit('success');
  },
});

const [Modal, modalApi] = useVbenModal({
  onOpenChange: async (open: boolean) => {
    if (open) {
      await formApi.resetValues();
    }
  },
});
</script>
