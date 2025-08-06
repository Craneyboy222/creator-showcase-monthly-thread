CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_threads_createdAt ON Threads(createdAt);
CREATE INDEX idx_posts_createdAt ON Posts(createdAt);
CREATE INDEX idx_comments_createdAt ON Comments(createdAt);
CREATE INDEX idx_votes_userId ON Votes(userId);
CREATE INDEX idx_reports_createdAt ON Reports(createdAt);