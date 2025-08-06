/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

/**
 * Represents a user profile with post and comment history.
 */
export interface UserProfile extends User {
  posts: Post[];
  comments: Comment[];
}