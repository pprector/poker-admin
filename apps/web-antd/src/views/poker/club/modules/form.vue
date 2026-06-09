<template>
  <VbenModal title="门店信息" :width="700">
    <VbenForm :form="form" />
  </VbenModal>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { useVbenForm, useVbenModal } from '@vben/common-ui';

import { getClub, createClub, updateClub } from '#/api/poker/club';

const emit = defineEmits<{ success: [] }>();

const [Form, formApi] = useVbenForm({
  schema: [
    { field: 'name', label: '门店名称', component: 'Input', required: true },
    { field: 'address', label: '地址', component: 'Input', required: true },
    { field: 'phone', label: '联系电话', component: 'Input', required: true },
    { field: 'logoUrl', label: 'Logo图片URL', component: 'Input' },
    { field: 'openHours', label: '营业时间', component: 'Input' },
    { field: 'introText', label: '门店介绍', component: 'Textarea', componentProps: { rows: 3 } },
    {
      field: 'status',
      label: '状态',
      component: 'Select',
      componentProps: {
        options: [
          { label: '正常', value: 1 },
          { label: '下线', value: 0 },
        ],
      },
    },
    {
      field: 'themeTemplate',
      label: '主题模板',
      component: 'Select',
      componentProps: {
        options: [
          { label: '暗夜紫金', value: 'night_purple' },
          { label: '精酿暖棕', value: 'warm_brown' },
          { label: '霓虹赛博', value: 'neon_cyber' },
          { label: '简约白', value: 'simple_white' },
          { label: '中国红', value: 'china_red' },
          { label: '海岸蓝', value: 'coast_blue' },
        ],
      },
    },
    { field: 'themeColor', label: '主题主色', component: 'Input' },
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
    if (values.id) {
      await updateClub(values);
    } else {
      await createClub(values);
    }
    emit('success');
  },
});

const [Modal, modalApi] = useVbenModal({
  onOpenChange: async (open: boolean) => {
    if (open) {
      const id = modalApi.getProps().id;
      if (id) {
        const data = await getClub(id);
        await formApi.setValues(data);
      } else {
        await formApi.resetValues();
      }
    }
  },
});
</script>
