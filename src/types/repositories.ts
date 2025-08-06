import { User, Thread, Post, Comment, Vote, Report } from './models';

export interface UserRepository {
  findById(id: number): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(user: User): Promise<User>;
}

export interface ThreadRepository {
  findAll(): Promise<Thread[]>;
  findById(id: number): Promise<Thread | null>;
  create(thread: Thread): Promise<Thread>;
}

export interface PostRepository {
  findByThreadId(threadId: number): Promise<Post[]>;
  findById(id: number): Promise<Post | null>;
  create(post: Post): Promise<Post>;
}

export interface CommentRepository {
  findByPostId(postId: number): Promise<Comment[]>;
  findById(id: number): Promise<Comment | null>;
  create(comment: Comment): Promise<Comment>;
}

export interface VoteRepository {
  create(vote: Vote): Promise<Vote>;
}

export interface ReportRepository {
  create(report: Report): Promise<Report>;
}