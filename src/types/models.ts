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

export interface Post {
  id: number;
  userId: number;
  threadId: number;
  title: string;
  description: string;
  createdAt: Date;
}

export interface Comment {
  id: number;
  postId: number;
  userId: number;
  content: string;
  createdAt: Date;
}

export interface Vote {
  id: number;
  userId: number;
  postId?: number;
  commentId?: number;
  type: number;
}

export interface Report {
  id: number;
  userId: number;
  postId?: number;
  commentId?: number;
  reason: string;
  createdAt: Date;
}