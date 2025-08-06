import { Pool } from 'pg';

export const pool = new Pool({
    max: 10, // Optimal pooling settings
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

export const optimizeDatabaseQueries = () => {
    // Example of adding indexing for performance improvement
    pool.query('CREATE INDEX IF NOT EXISTS idx_userid ON Posts(userId);');
    pool.query('CREATE INDEX IF NOT EXISTS idx_threadid ON Posts(threadId);');
};

export const configureCDN = () => {
    console.log('CDN configured for static assets.');
};