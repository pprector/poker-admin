import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace ClubUserApi {
  export interface ClubUser {
    id?: number;
    clubId: number;
    userId?: number;
    openid?: string;
    unionid?: string;
    phone?: string;
    nickname?: string;
    avatar?: string;
    role?: string;
    totalPoints?: number;
    currentPoints?: number;
    totalRecharge?: number;
    status?: number;
    lastVisitTime?: string;
    visitCount?: number;
    createTime?: string;
  }
}

export function getClubUserPage(params: PageParam & { clubId?: number; role?: string; status?: number; nickname?: string }) {
  return requestClient.get<PageResult<ClubUserApi.ClubUser>>('/club-user/page', { params });
}

export function createClubUser(data: ClubUserApi.ClubUser) {
  return requestClient.post('/club-user/create', data);
}

export function updateClubUser(data: ClubUserApi.ClubUser) {
  return requestClient.put('/club-user/update', data);
}

export function deleteClubUser(id: number) {
  return requestClient.delete('/club-user/delete', { params: { id } });
}

export function getClubUser(id: number) {
  return requestClient.get<ClubUserApi.ClubUser>('/club-user/get', { params: { id } });
}

export function getClubUsersByClub(clubId: number) {
  return requestClient.get<ClubUserApi.ClubUser[]>(`/club-user/get-by-club/${clubId}`);
}

export function getClubUserByUser(userId: number) {
  return requestClient.get<ClubUserApi.ClubUser>(`/club-user/get-by-user/${userId}`);
}
