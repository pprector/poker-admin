import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace RechargeRecordApi {
  export interface RechargeRecord {
    id?: number;
    clubId: number;
    userId: number;
    amount?: number;
    bonusAmount?: number;
    actualAmount?: number;
    pointsAwarded?: number;
    paymentMethod?: string;
    status?: string;
    createTime?: string;
  }
}

export function getRechargeRecordPage(params: PageParam & { clubId?: number; userId?: number; status?: string }) {
  return requestClient.get<PageResult<RechargeRecordApi.RechargeRecord>>('/recharge-record/page', { params });
}

export function createRechargeRecord(data: RechargeRecordApi.RechargeRecord) {
  return requestClient.post('/recharge-record/create', data);
}

export function confirmRecharge(id: number) {
  return requestClient.put('/recharge-record/confirm', { id });
}

export function getRechargeUserSummary(params: { clubId: number; userId: number }) {
  return requestClient.get('/recharge-record/user-summary', { params });
}
