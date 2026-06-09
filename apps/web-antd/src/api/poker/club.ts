import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace ClubApi {
  export interface Club {
    id?: number;
    name: string;
    logoUrl?: string;
    address: string;
    phone: string;
    openHours?: string;
    photos?: string;
    introText?: string;
    themeColor?: string;
    themeConfig?: string;
    themeTemplate?: string;
    moduleFlags?: string;
    ownerId?: number;
    status?: number;
    createTime?: string;
  }
}

export function getClubPage(params: PageParam & { name?: string; status?: number }) {
  return requestClient.get<PageResult<ClubApi.Club>>('/club/page', { params });
}

export function getClub(id: number) {
  return requestClient.get<ClubApi.Club>(`/club/get?id=${id}`);
}

export function createClub(data: ClubApi.Club) {
  return requestClient.post('/club/create', data);
}

export function updateClub(data: ClubApi.Club) {
  return requestClient.put('/club/update', data);
}

export function deleteClub(id: number) {
  return requestClient.delete(`/club/delete?id=${id}`);
}
