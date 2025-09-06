// Performance monitoring utilities
export class PerformanceMonitor {
    constructor() {
        this.metrics = new Map();
    }

    startTimer(label) {
        this.metrics.set(label, { start: performance.now() });
    }

    endTimer(label) {
        const metric = this.metrics.get(label);
        if (metric) {
            const duration = performance.now() - metric.start;
            this.metrics.set(label, { ...metric, duration, end: performance.now() });
            return duration;
        }
        return null;
    }

    getMetrics() {
        return Object.fromEntries(this.metrics);
    }

    logMetrics() {
        console.log('Performance Metrics:', this.getMetrics());
    }
}

// Global performance monitor
export const perfMonitor = new PerformanceMonitor();

// API route performance wrapper
export const withPerformanceMonitoring = (handler, routeName) => {
    return async (request, context) => {
        const timerLabel = `${routeName}-${Date.now()}`;
        perfMonitor.startTimer(timerLabel);

        try {
            const response = await handler(request, context);
            const duration = perfMonitor.endTimer(timerLabel);

            // Log slow requests (>1 second)
            if (duration > 1000) {
                console.warn(`Slow API request: ${routeName} took ${duration.toFixed(2)}ms`);
            }

            return response;
        } catch (error) {
            perfMonitor.endTimer(timerLabel);
            throw error;
        }
    };
};

// Database query performance monitoring
export const logSlowQueries = (query, duration) => {
    if (duration > 500) { // Log queries slower than 500ms
        console.warn(`Slow database query (${duration.toFixed(2)}ms):`, query);
    }
};
