/* Validation types */

/**
 * Represents validation errors for a field.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents a collection of validation errors.
 */
export interface ValidationErrors {
  [key: string]: ValidationError[];
}