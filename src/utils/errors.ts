export interface ApiError {
  message: string;
  status?: number;
}

export function handleApiError(error: unknown): Response {
  const e = error as ApiError;
  return Response.json(
    { error: e.message || 'An unexpected error occurred' },
    { status: e.status ?? 500 }
  );
}
