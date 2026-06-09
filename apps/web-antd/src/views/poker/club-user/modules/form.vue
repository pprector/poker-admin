<template>
  <VbenModal title="俱乐部用户" :width="600">
    <VbenForm :form="form" />
  </VbenModal>
</template>

<script setup lang="ts">
import { useVbenForm, useVbenModal } from '@vben/common-ui';

import { createClubUser, updateClubUser, getClubUser } from '#/api/poker/club-user';

const emit = defineEmits<{ success: [] }>();

const [Form, formApi] = useVbenForm({
  schema: [
    { field: 'clubId', label: '门店编号', component: 'InputNumber', required: true },
    { field: 'nickname', label: '昵称', component: 'Input' },
    { field: 'phone', label: '手机号', component: 'Input' },
    {
      field: 'role',
      label: '角色',
      component: 'Select',
      componentProps: {
        options: [
          { label: '玩家', value: 'PLAYER' },
          { label: '经营者', value: 'OPERATOR' },
          { label: '管理员', value: 'ADMIN' },
        ],
      },
    },
    {
      field: 'status',
      label: '状态',
      component: 'Switch',
      componentProps: {
        activeValue: 1,
        inactiveValue: 0,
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
    if (values.id) {
      await updateClubUser(values);
    } else {
      await createClubUser(values);
    }
    emit('success');
  },
});

const [Modal, modalApi] = useVbenModal({
  onOpenChange: async (open: boolean) => {
    if (open) {
      const id = modalApi.getProps().id;
      if (id) {
        const data = await getClubUser(id);
        await formApi.setValues(data);
      } else {
        await formApi.resetValues();
      }
    }
  },
});
</script>
