import Redis from 'ioredis';

const redis = new Redis();

export const cacheGet = async (key: string) => {
    return await redis.get(key);
};

export const cacheSet = async (key: string, value: string, expireTime: number) => {
    await redis.set(key, value, 'EX', expireTime);
};

export const cacheMiddleware = async (req, res, next) => {
    const cacheKey = req.originalUrl;
    const cachedResponse = await cacheGet(cacheKey);
    if (cachedResponse) {
        res.send(JSON.parse(cachedResponse));
    } else {
        res.sendResponse = res.send;
        res.send = (body) => {
            cacheSet(cacheKey, JSON.stringify(body), 60);
            res.sendResponse(body);
        };
        next();
    }
};

export default redis;