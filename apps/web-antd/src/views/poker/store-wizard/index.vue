<template>
  <Page :auto-load="false">
    <PageHeader>
      <template #title>
        <div class="flex items-center gap-2">
          <span>开店向导</span>
        </div>
      </template>
      <template #description>
        跟着指引，一步步完成门店搭建，轻松开启德州酒馆
      </template>
    </PageHeader>
    <PageContent>
      <div class="wizard-container max-w-3xl mx-auto">
        <Steps v-model:current="currentStep" class="mb-8">
          <Steps.Step title="基础信息" description="填写门店基本信息" />
          <Steps.Step title="经营模式" description="选择积分与经营策略" />
          <Steps.Step title="主题设置" description="定制品牌外观" />
          <Steps.Step title="完成" description="查看开店结果" />
        </Steps>

        <div class="wizard-content bg-white rounded-lg shadow-sm p-8">
          <div v-show="currentStep === 0">
            <h3 class="text-lg font-semibold mb-4">填写门店基础信息</h3>
            <Form :model="formData" :labelCol="{ style: { width: '120px' } }" class="max-w-lg">
              <Form.Item label="门店名称" required>
                <Input v-model:value="formData.name" placeholder="如：老友精酿扑克吧" />
              </Form.Item>
              <Form.Item label="门店地址" required>
                <Input v-model:value="formData.address" placeholder="如：朝阳区三里屯路88号" />
              </Form.Item>
              <Form.Item label="联系电话" required>
                <Input v-model:value="formData.phone" placeholder="如：13812345678" />
              </Form.Item>
              <Form.Item label="营业时间">
                <Input v-model:value="formData.openHours" placeholder="如：周一至周日 18:00-02:00" />
              </Form.Item>
              <Form.Item label="门店介绍">
                <Input v-model:value="formData.introText" type="textarea" :rows="3" placeholder="一句话介绍您的门店..." />
              </Form.Item>
            </Form>
          </div>

          <div v-show="currentStep === 1">
            <h3 class="text-lg font-semibold mb-4">选择经营模式</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card
                :class="['cursor-pointer border-2 transition-all', formData.templateName === 'social_light' ? 'border-blue-500' : 'border-gray-200']"
                @click="formData.templateName = 'social_light'"
              >
                <h4 class="font-semibold text-lg mb-2">社交轻量</h4>
                <p class="text-gray-500 text-sm">适合以社交为主的酒馆</p>
                <ul class="mt-2 text-sm text-gray-600 space-y-1">
                  <li>• 消费送积分（1元=100分）</li>
                  <li>• 赛事排名送积分</li>
                  <li>• 基础储值功能</li>
                </ul>
              </Card>
              <Card
                :class="['cursor-pointer border-2 transition-all', formData.templateName === 'recharge_boost' ? 'border-blue-500' : 'border-gray-200']"
                @click="formData.templateName = 'recharge_boost'"
              >
                <h4 class="font-semibold text-lg mb-2">储值加速</h4>
                <p class="text-gray-500 text-sm">适合鼓励储值的酒馆</p>
                <ul class="mt-2 text-sm text-gray-600 space-y-1">
                  <li>• 赛事积分 ×1.5 倍加速</li>
                  <li>• 消费积分 ×1.2 倍加速</li>
                  <li>• 适合储值会员体系</li>
                </ul>
              </Card>
            </div>
          </div>

          <div v-show="currentStep === 2">
            <h3 class="text-lg font-semibold mb-4">定制门店主题</h3>
            <Form :labelCol="{ style: { width: '120px' } }" class="max-w-lg">
              <Form.Item label="主题模板">
                <Select v-model:value="formData.themeTemplate" class="w-full">
                  <Select.Option label="暗夜紫金" value="night_purple" />
                  <Select.Option label="精酿暖棕" value="warm_brown" />
                  <Select.Option label="霓虹赛博" value="neon_cyber" />
                  <Select.Option label="简约白" value="simple_white" />
                  <Select.Option label="中国红" value="china_red" />
                  <Select.Option label="海岸蓝" value="coast_blue" />
                </Select>
              </Form.Item>
              <Form.Item label="主题主色">
                <Input v-model:value="formData.themeColor" placeholder="#667eea" />
              </Form.Item>
              <Form.Item label="Logo URL">
                <Input v-model:value="formData.logoUrl" placeholder="上传门店Logo图片链接" />
              </Form.Item>
            </Form>
          </div>

          <div v-show="currentStep === 3" class="text-center py-8">
            <CheckCircleOutlined class="text-6xl text-green-500 mb-4" />
            <h3 class="text-2xl font-bold mb-2">门店搭建完成！</h3>
            <p class="text-gray-500 mb-6">您的门店 {{ formData.name || '未命名门店' }} 已成功创建，可以开始运营了</p>
            <div class="flex justify-center gap-4">
              <Button type="primary" @click="router.push('/poker/club')">查看门店列表</Button>
              <Button @click="router.push('/poker/club-biz-config')">配置经营策略</Button>
            </div>
          </div>
        </div>

        <div v-if="currentStep < 3" class="flex justify-between mt-6">
          <Button :disabled="currentStep === 0" @click="prevStep">上一步</Button>
          <Button type="primary" @click="nextStep">
            {{ currentStep === 2 ? '完成创建' : '下一步' }}
          </Button>
        </div>
      </div>
    </PageContent>
  </Page>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { Steps, Form, Input, Select, Card, Button, message } from 'ant-design-vue';
import { CheckCircleOutlined } from '@ant-design/icons-vue';

import { createClub } from '#/api/poker/club';
import { createBizConfig } from '#/api/poker/club-biz-config';

const router = useRouter();

const currentStep = ref(0);

const formData = reactive({
  name: '',
  address: '',
  phone: '',
  openHours: '',
  introText: '',
  logoUrl: '',
  themeColor: '#667eea',
  themeTemplate: 'night_purple',
  templateName: 'social_light',
});

async function nextStep() {
  if (currentStep.value === 0) {
    if (!formData.name || !formData.address || !formData.phone) {
      message.warning('请填写门店基础信息');
      return;
    }
  }
  if (currentStep.value === 2) {
    const clubId = await submitClub();
    if (clubId) {
      await submitBizConfig(clubId);
    }
  }
  currentStep.value++;
}

function prevStep() {
  if (currentStep.value > 0) currentStep.value--;
}

async function submitClub() {
  try {
    const res = await createClub({
      name: formData.name,
      address: formData.address,
      phone: formData.phone,
      openHours: formData.openHours,
      introText: formData.introText,
      logoUrl: formData.logoUrl,
      themeColor: formData.themeColor,
      themeTemplate: formData.themeTemplate,
      status: 1,
    });
    message.success('门店创建成功');
    return res;
  } catch {
    message.error('门店创建失败');
    return null;
  }
}

async function submitBizConfig(clubId: number) {
  try {
    await createBizConfig({
      clubId,
      templateName: formData.templateName,
      consumePointsEnabled: 1,
      consumePointsRatio: 100,
      eventPointsEnabled: 1,
      firstVisitBonus: 100,
    });
    message.success('经营配置完成');
  } catch {
    message.warning('经营配置创建失败，请稍后在经营配置页面手动设置');
  }
}
</script>

<style scoped>
.wizard-container {
  min-height: 400px;
}
</style>
