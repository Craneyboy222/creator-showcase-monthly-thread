export type User = {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
};

export type Thread = {
  id: number;
  title: string;
  createdAt: Date;
  isPinned: boolean;
};

export type Post = {
  id: number;
  userId: number;
  threadId: number;
  title: string;
  description: string;
  createdAt: Date;
};

export type Comment = {
  id: number;
  postId: number;
  userId: number;
  content: string;
  createdAt: Date;
};

export type Vote = {
  id: number;
  userId: number;
  postId: number;
  commentId: number;
  type: 'upvote' | 'downvote';
};

export type Report = {
  id: number;
  userId: number;
  postId: number;
  commentId: number;
  reason: string;
  createdAt: Date;
};