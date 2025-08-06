/* Error types */

/**
 * Represents a standard application error.
 */
export interface AppError {
  message: string;
  statusCode: number;
  details?: string;
}

/**
 * Represents an error returned from an API call.
 */
export interface ApiError extends AppError {
  endpoint: string;
  method: string;
}