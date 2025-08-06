export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
}

export interface Thread {
  id: string;
  title: string;
  createdAt: Date;
  isPinned: boolean;
}

export interface Post {
  id: string;
  userId: string;
  threadId: string;
  title: string;
  description: string;
  createdAt: Date;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: Date;
}

export interface Vote {
  id: string;
  userId: string;
  postId?: string;
  commentId?: string;
  type: 'upvote' | 'downvote';
}

export interface Report {
  id: string;
  userId: string;
  postId?: string;
  commentId?: string;
  reason: string;
  createdAt: Date;
}