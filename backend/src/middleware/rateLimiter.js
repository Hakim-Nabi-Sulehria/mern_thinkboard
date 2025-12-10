import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try {
        const { success } = await ratelimit.limit("my-limit");
        if (!success) {
            return res.status(429).json({ message: 'Too Many Requests. Try again later' });
        }
        next();
    } catch (error) {
        console.error('Rate Limiter Error:', error);
        res.status(500).json({ message: 'Internal Server Error' });
        next(error);
    }

};

export default rateLimiter;