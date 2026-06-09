import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace ClubBizConfigApi {
  export interface BizConfig {
    id?: number;
    clubId: number;
    templateName?: string;
    consumePointsEnabled?: number;
    consumePointsRatio?: number;
    consumePointsThreshold?: string;
    consumePointsFixed?: number;
    eventPointsEnabled?: number;
    eventPointsTemplate?: string;
    eventPointsCustom?: string;
    firstVisitBonus?: number;
    dailyCheckinPoints?: number;
    rechargeEnabled?: number;
    rechargeMode?: string;
    rechargeDiscountRate?: number;
    rechargeBonusRules?: string;
    pointsUsage?: string;
    exchangeRate?: number;
    deductRate?: number;
    entryPointsCost?: number;
    createTime?: string;
  }
}

export function getBizConfigPage(params: PageParam & { clubId?: number; templateName?: string }) {
  return requestClient.get<PageResult<ClubBizConfigApi.BizConfig>>('/club-biz-config/page', { params });
}

export function createBizConfig(data: ClubBizConfigApi.BizConfig) {
  return requestClient.post('/club-biz-config/create', data);
}

export function updateBizConfig(data: ClubBizConfigApi.BizConfig) {
  return requestClient.put('/club-biz-config/update', data);
}

export function getBizConfigByClub(clubId: number) {
  return requestClient.get<ClubBizConfigApi.BizConfig>(`/club-biz-config/get-by-club?clubId=${clubId}`);
}

export function getBizConfig(id: number) {
  return requestClient.get<ClubBizConfigApi.BizConfig>(`/club-biz-config/get?id=${id}`);
}

export function deleteBizConfig(id: number) {
  return requestClient.delete('/club-biz-config/delete', { params: { id } });
}
