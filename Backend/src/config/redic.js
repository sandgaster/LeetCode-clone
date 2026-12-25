import { createClient } from 'redis'

export const redisClient = createClient({
    username: 'default',
    password: process.env.REDIC_PASSWORD,
    socket: {
        host: 'redis-19934.c212.ap-south-1-1.ec2.redns.redis-cloud.com',
        port: 19934
    }
});

