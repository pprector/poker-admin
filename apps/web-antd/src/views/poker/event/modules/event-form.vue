<template>
  <VbenModal title="赛事活动" :width="700">
    <VbenForm :form="form" />
  </VbenModal>
</template>

<script setup lang="ts">
import { useVbenForm, useVbenModal } from '@vben/common-ui';

import { createEvent, updateEvent, getEvent } from '#/api/poker/event';

const emit = defineEmits<{ success: [] }>();

const [Form, formApi] = useVbenForm({
  schema: [
    { field: 'clubId', label: '门店编号', component: 'InputNumber', required: true },
    { field: 'title', label: '活动名称', component: 'Input', required: true },
    {
      field: 'type',
      label: '活动类型',
      component: 'Select',
      componentProps: {
        options: [
          { label: '社交局', value: 'SOCIAL' },
          { label: '锦标赛', value: 'TOURNAMENT' },
        ],
      },
    },
    { field: 'description', label: '活动描述', component: 'Textarea' },
    { field: 'startTime', label: '开始时间', component: 'DatePicker', componentProps: { showTime: true, valueFormat: 'YYYY-MM-DD HH:mm:ss' } },
    { field: 'endTime', label: '结束时间', component: 'DatePicker', componentProps: { showTime: true, valueFormat: 'YYYY-MM-DD HH:mm:ss' } },
    { field: 'registrationDeadline', label: '报名截止时间', component: 'DatePicker', componentProps: { showTime: true, valueFormat: 'YYYY-MM-DD HH:mm:ss' } },
    { field: 'maxPlayers', label: '最大参赛人数', component: 'InputNumber', componentProps: { min: 1 } },
    { field: 'minPlayers', label: '最小参赛人数', component: 'InputNumber', componentProps: { min: 1 } },
    { field: 'entryFee', label: '报名费', component: 'InputNumber', componentProps: { min: 0 } },
    { field: 'entryPoints', label: '报名所需积分', component: 'InputNumber', componentProps: { min: 0 } },
    { field: 'prizePool', label: '奖池金额', component: 'InputNumber', componentProps: { min: 0 } },
    { field: 'blindStructure', label: '盲注结构', component: 'Input' },
    { field: 'levelDuration', label: '级别时长(分钟)', component: 'InputNumber', componentProps: { min: 1 } },
    { field: 'coverImage', label: '封面图片', component: 'Input' },
    { field: 'location', label: '活动地点', component: 'Input' },
  ],
  commonConfig: {
    labelWidth: 150,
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
    if (values.id) {
      await updateEvent(values);
    } else {
      await createEvent(values);
    }
    emit('success');
  },
});

const [Modal, modalApi] = useVbenModal({
  onOpenChange: async (open: boolean) => {
    if (open) {
      const id = modalApi.getProps().id;
      if (id) {
        const data = await getEvent(id);
        await formApi.setValues(data);
      } else {
        await formApi.resetValues();
      }
    }
  },
});
</script>
