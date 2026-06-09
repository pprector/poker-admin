<template>
  <VbenModal title="经营配置" :width="700">
    <VbenForm :form="form" />
  </VbenModal>
</template>

<script setup lang="ts">
import { useVbenForm, useVbenModal } from '@vben/common-ui';

import { createBizConfig, updateBizConfig, getBizConfig } from '#/api/poker/club-biz-config';

const emit = defineEmits<{ success: [] }>();

const [Form, formApi] = useVbenForm({
  schema: [
    { field: 'clubId', label: '门店编号', component: 'InputNumber', required: true },
    {
      field: 'templateName',
      label: '经营模板',
      component: 'Select',
      required: true,
      componentProps: {
        options: [
          { label: '社交轻量（默认）', value: 'social_light' },
          { label: '储值加速', value: 'recharge_boost' },
        ],
      },
    },
    {
      field: 'consumePointsEnabled',
      label: '消费送积分',
      component: 'Switch',
      componentProps: {
        activeValue: 1,
        inactiveValue: 0,
      },
    },
    {
      field: 'consumePointsRatio',
      label: '消费1元=X积分',
      component: 'InputNumber',
      componentProps: { min: 0 },
      ifShow: ({ values }: any) => values.consumePointsEnabled === 1,
    },
    {
      field: 'consumePointsThreshold',
      label: '消费满X元才送',
      component: 'InputNumber',
      componentProps: { min: 0 },
      ifShow: ({ values }: any) => values.consumePointsEnabled === 1,
    },
    {
      field: 'consumePointsFixed',
      label: '满额固定赠送积分',
      component: 'InputNumber',
      componentProps: { min: 0 },
      ifShow: ({ values }: any) => values.consumePointsEnabled === 1,
    },
    {
      field: 'eventPointsEnabled',
      label: '赛事送积分',
      component: 'Switch',
      componentProps: {
        activeValue: 1,
        inactiveValue: 0,
      },
    },
    {
      field: 'firstVisitBonus',
      label: '首次到店赠送积分',
      component: 'InputNumber',
      componentProps: { min: 0 },
    },
    {
      field: 'dailyCheckinPoints',
      label: '每日签到积分',
      component: 'InputNumber',
      componentProps: { min: 0 },
    },
    {
      field: 'rechargeEnabled',
      label: '储值功能',
      component: 'Switch',
      componentProps: {
        activeValue: 1,
        inactiveValue: 0,
      },
    },
    {
      field: 'eventPointsTemplate',
      label: '赛事积分模板',
      component: 'Select',
      componentProps: {
        options: [
          { label: '按排名阶梯', value: 'rank_based' },
          { label: '按参赛人数比例', value: 'ratio_based' },
          { label: '自定义', value: 'custom' },
        ],
      },
      ifShow: ({ values }: any) => values.eventPointsEnabled === 1,
    },
    {
      field: 'eventPointsCustom',
      label: '赛事积分自定义规则',
      component: 'Input',
      ifShow: ({ values }: any) => values.eventPointsEnabled === 1 && values.eventPointsTemplate === 'custom',
    },
    {
      field: 'rechargeMode',
      label: '充值模式',
      component: 'Select',
      componentProps: {
        options: [
          { label: '固定比例', value: 'fixed_rate' },
          { label: '阶梯赠送', value: 'tiered_bonus' },
          { label: '自定义规则', value: 'custom' },
        ],
      },
      ifShow: ({ values }: any) => values.rechargeEnabled === 1,
    },
    {
      field: 'rechargeDiscountRate',
      label: '充值折扣率',
      component: 'InputNumber',
      componentProps: { min: 0, max: 100 },
      ifShow: ({ values }: any) => values.rechargeEnabled === 1,
    },
    {
      field: 'rechargeBonusRules',
      label: '充值赠送规则',
      component: 'Input',
      ifShow: ({ values }: any) => values.rechargeEnabled === 1,
    },
    {
      field: 'pointsUsage',
      label: '积分用途',
      component: 'Select',
      componentProps: {
        options: [
          { label: '兑换入场券', value: 'entry_ticket' },
          { label: '兑换商品', value: 'product' },
          { label: '抵扣消费', value: 'deduct' },
          { label: '全部', value: 'all' },
        ],
      },
    },
    {
      field: 'exchangeRate',
      label: '兑换汇率',
      component: 'InputNumber',
      componentProps: { min: 0 },
    },
    {
      field: 'deductRate',
      label: '抵扣比例',
      component: 'InputNumber',
      componentProps: { min: 0, max: 100 },
    },
    {
      field: 'entryPointsCost',
      label: '兑换入场券所需积分',
      component: 'InputNumber',
      componentProps: { min: 0 },
    },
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
      await updateBizConfig(values);
    } else {
      await createBizConfig(values);
    }
    emit('success');
  },
});

const [Modal, modalApi] = useVbenModal({
  onOpenChange: async (open: boolean) => {
    if (open) {
      const id = modalApi.getProps().id;
      if (id) {
        const data = await getBizConfig(id);
        await formApi.setValues(data);
      } else {
        await formApi.resetValues();
      }
    }
  },
});
</script>
