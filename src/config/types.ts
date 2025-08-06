/* TypeScript types */
export type UserRole = 'admin' | 'moderator' | 'user';
export type VoteType = 'upvote' | 'downvote';
export type ReportReason = 'spam' | 'abuse' | 'other';
export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}
export interface Thread {
  id: number;
  title: string;
  createdAt: Date;
  isPinned: boolean;
}