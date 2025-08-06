/* Common types */

/**
 * Represents a notification in the system.
 */
export interface Notification {
  id: string;
  userId: string;
  message: string;
  createdAt: Date;
  read: boolean;
}