<template>
  <VbenModal title="积分调整" :width="500">
    <VbenForm :form="form" />
  </VbenModal>
</template>

<script setup lang="ts">
import { useVbenForm, useVbenModal } from '@vben/common-ui';

import { createPointsLog } from '#/api/poker/points-log';

const emit = defineEmits<{ success: [] }>();

const [Form, formApi] = useVbenForm({
  schema: [
    { field: 'clubId', label: '门店编号', component: 'InputNumber', required: true },
    { field: 'userId', label: '用户编号', component: 'InputNumber', required: true },
    {
      field: 'type',
      label: '调整类型',
      component: 'Select',
      required: true,
      componentProps: {
        options: [
          { label: '调整', value: 'ADMIN' },
          { label: '赠送', value: 'BONUS' },
        ],
      },
    },
    {
      field: 'amount',
      label: '变动数量',
      component: 'InputNumber',
      required: true,
      componentProps: { min: 0 },
    },
    {
      field: 'remark',
      label: '备注',
      component: 'Input',
      componentProps: { placeholder: '请输入调整原因' },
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
    await createPointsLog(values);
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
