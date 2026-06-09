import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace EventApi {
  export interface Event {
    id?: number;
    clubId: number;
    title: string;
    type?: string;
    description?: string;
    startTime?: string;
    endTime?: string;
    registrationDeadline?: string;
    maxPlayers?: number;
    minPlayers?: number;
    currentPlayers?: number;
    entryFee?: number;
    entryPoints?: number;
    prizePool?: number;
    prizeDistribution?: string;
    blindStructure?: string;
    levelDuration?: number;
    status?: string;
    coverImage?: string;
    location?: string;
    createTime?: string;
  }

  export interface Registration {
    id?: number;
    eventId: number;
    userId?: number;
    seatNumber?: number;
    registrationTime?: string;
    status?: string;
    createTime?: string;
  }

  export interface Result {
    id?: number;
    eventId: number;
    userId?: number;
    rank?: number;
    prizeAmount?: number;
    pointsEarned?: number;
    createTime?: string;
  }
}

export function getEventPage(params: PageParam & { clubId?: number; title?: string; type?: string; status?: string }) {
  return requestClient.get<PageResult<EventApi.Event>>('/event/page', { params });
}

export function createEvent(data: EventApi.Event) {
  return requestClient.post('/event/create', data);
}

export function updateEvent(data: EventApi.Event) {
  return requestClient.put('/event/update', data);
}

export function updateEventStatus(id: number, status: string) {
  return requestClient.put('/event/update-status', { id, status });
}

export function deleteEvent(id: number) {
  return requestClient.delete('/event/delete', { params: { id } });
}

export function getEvent(id: number) {
  return requestClient.get<EventApi.Event>(`/event/get?id=${id}`);
}

export function registerPlayer(data: { eventId: number; userId: number }) {
  return requestClient.post('/event/register', data);
}

export function cancelRegistration(id: number) {
  return requestClient.put('/event/cancel-registration', { id });
}

export function getRegistrations(params: { eventId: number }) {
  return requestClient.get<EventApi.Registration[]>('/event/registrations', { params });
}

export function finalizeResults(data: { eventId: number; results: EventApi.Result[] }) {
  return requestClient.post('/event/finalize-results', data);
}
