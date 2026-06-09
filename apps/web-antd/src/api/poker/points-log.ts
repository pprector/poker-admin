import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace PointsLogApi {
  export interface PointsLog {
    id?: number;
    clubId: number;
    userId: number;
    type?: string;
    amount?: number;
    balanceBefore?: number;
    balanceAfter?: number;
    sourceType?: string;
    sourceId?: number;
    remark?: string;
    createTime?: string;
  }
}

export function getPointsLogPage(params: PageParam & { clubId?: number; userId?: number; type?: string }) {
  return requestClient.get<PageResult<PointsLogApi.PointsLog>>('/points-log/page', { params });
}

export function createPointsLog(data: PointsLogApi.PointsLog) {
  return requestClient.post('/points-log/create', data);
}

export function getPointsLogUserSummary(params: { clubId: number; userId: number }) {
  return requestClient.get('/points-log/user-summary', { params });
}
