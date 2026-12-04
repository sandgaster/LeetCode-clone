import { createClient } from 'redis';
import 'dotenv/config';

export const Redisclient = createClient({
    username: 'default',
    password: process.env.REDIC_PASSWORD,
    socket: {
        host: 'shimmery-songs-toes-54618.db.redis.io',
        port: 15776,
        // Enable TLS only if your Redis Cloud endpoint requires it.
    }
});

Redisclient.on('error', (err) => {
    console.log('Redis Client Error:', err.message);
});

Redisclient.on('ready', () => {
    console.log('Redis is ready and authenticated');
});