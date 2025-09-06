// Simple in-memory cache for expensive queries
class SimpleCache {
    constructor() {
        this.cache = new Map();
        this.ttl = new Map(); // Time to live
    }

    set(key, value, ttlMs = 5 * 60 * 1000) { // Default 5 minutes
        this.cache.set(key, value);
        this.ttl.set(key, Date.now() + ttlMs);
    }

    get(key) {
        const ttl = this.ttl.get(key);
        if (ttl && Date.now() > ttl) {
            this.cache.delete(key);
            this.ttl.delete(key);
            return null;
        }
        return this.cache.get(key);
    }

    has(key) {
        return this.get(key) !== null;
    }

    delete(key) {
        this.cache.delete(key);
        this.ttl.delete(key);
    }

    clear() {
        this.cache.clear();
        this.ttl.clear();
    }

    // Get cache stats
    getStats() {
        return {
            size: this.cache.size,
            keys: Array.from(this.cache.keys())
        };
    }
}

// Global cache instance
export const queryCache = new SimpleCache();

// Cache helper functions
export const cacheKey = {
    customers: (params) => `customers:${JSON.stringify(params)}`,
    vehicles: (params) => `vehicles:${JSON.stringify(params)}`,
    washes: (params) => `washes:${JSON.stringify(params)}`,
    dashboardStats: (period) => `dashboard:${period}`,
    loyaltyTiers: () => 'loyalty:tiers',
    loyaltyStats: (customerId) => customerId ? `loyalty:customer:${customerId}` : 'loyalty:global'
};

// Cache middleware for API routes
export const withCache = (handler, cacheKeyFn, ttlMs = 5 * 60 * 1000) => {
    return async (request, context) => {
        const key = cacheKeyFn(request);

        // Try to get from cache
        const cached = queryCache.get(key);
        if (cached) {
            return new Response(JSON.stringify(cached), {
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Execute handler
        const response = await handler(request, context);

        // Cache the response if successful
        if (response.ok) {
            const data = await response.json();
            queryCache.set(key, data, ttlMs);
            return new Response(JSON.stringify(data), {
                status: response.status,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        return response;
    };
};
