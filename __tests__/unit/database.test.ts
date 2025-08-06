import { getUserById, createUser, updateUser, deleteUser } from '../services/userService';
import { getThreadById, createThread, updateThread, deleteThread } from '../services/threadService';
import { getPostById, createPost, updatePost, deletePost } from '../services/postService';
import { getCommentById, createComment, updateComment, deleteComment } from '../services/commentService';
import { getVoteById, createVote, deleteVote } from '../services/voteService';
import { pool } from '../db';

beforeAll(async () => {
  await pool.query('BEGIN');
});

afterAll(async () => {
  await pool.query('ROLLBACK');
  pool.end();
});

describe('User Service', () => {
  it('should create a new user', async () => {
    const user = await createUser('testuser', 'test@example.com', 'password123');
    expect(user).toHaveProperty('id');
  });
  // More unit tests for user service
});

describe('Thread Service', () => {
  it('should create a new thread', async () => {
    const thread = await createThread('New Thread', new Date());
    expect(thread).toHaveProperty('id');
  });
  // More unit tests for thread service
});

// Additional unit tests for Post, Comment, Vote services
