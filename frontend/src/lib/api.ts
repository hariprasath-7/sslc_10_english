const configuredBase = (import.meta.env.VITE_API_URL ?? '').trim();
const defaultProductionBase = import.meta.env.PROD ? 'https://sslc-10-english-wwhw.vercel.app' : '';

export const API_BASE_URL = (configuredBase || defaultProductionBase).replace(/\/+$/, '');

export function apiUrl(path: string) {
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export interface GoogleAuthResponse {
  token: string;
  tokenType: string;
  expiresIn: number;
  user: {
    id: string;
    googleId?: string;
    email: string;
    name: string;
    picture?: string | null;
    role?: string;
    authProvider?: string;
  };
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(apiUrl(path), { ...options, headers });
  } catch {
    throw new ApiError('Could not reach the server. Please check your connection and try again.', 0);
  }

  const text = await response.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const detail =
      data && typeof data === 'object' && 'detail' in data
        ? (data as { detail?: unknown }).detail
        : undefined;
    const message =
      typeof detail === 'string'
        ? detail
        : Array.isArray(detail)
          ? 'Invalid request. Please try again.'
          : response.status === 503
            ? 'Google Sign-In is not configured on the server yet.'
            : 'Request failed. Please try again.';
    throw new ApiError(message, response.status);
  }

  return data as T;
}

export interface RemoteProgressPayload {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  practice: Record<string, { correct: boolean; at: string }>;
  bookmarks: string[];
  hardIds: string[];
  masteredIds: string[];
  readUnits: number[];
  examAttempts: Array<{
    id: string;
    examId: string;
    examTitle: string;
    startedAt: string;
    submittedAt: string;
    autoScore: number;
    selfScore: number;
    totalScore: number;
    maxScore: number;
    answers: Array<{ questionId: string; response: string; selfCorrect?: boolean }>;
  }>;
  lastVisited?: { label: string; path: string; at: string } | null;
  updatedAt?: string | null;
}

function bearerHeaders(token: string): HeadersInit {
  return { Authorization: `Bearer ${token}` };
}

export function fetchRemoteProgress(token: string) {
  return apiFetch<{ progress: RemoteProgressPayload }>('/api/progress', {
    headers: bearerHeaders(token),
  });
}

export function saveRemoteProgress(token: string, progress: Omit<RemoteProgressPayload, 'examAttempts' | 'updatedAt'>) {
  return apiFetch<{ progress: RemoteProgressPayload }>('/api/progress', {
    method: 'PUT',
    headers: bearerHeaders(token),
    body: JSON.stringify(progress),
  });
}

export function saveRemoteExamAttempt(
  token: string,
  attempt: RemoteProgressPayload['examAttempts'][number],
) {
  return apiFetch<{ attempt: RemoteProgressPayload['examAttempts'][number] }>('/api/exam-attempts', {
    method: 'POST',
    headers: bearerHeaders(token),
    body: JSON.stringify(attempt),
  });
}
