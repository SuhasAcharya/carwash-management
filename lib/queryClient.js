import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 10 * 60 * 1000, // 10 minutes - increased for better caching
            gcTime: 30 * 60 * 1000, // 30 minutes - renamed from cacheTime
            retry: 2, // Increased retry attempts
            refetchOnWindowFocus: false,
            refetchOnMount: false, // Don't refetch on mount if data is fresh
            refetchOnReconnect: true,
            // Add background refetch for better UX
            refetchInterval: false, // Disable automatic refetching
            refetchIntervalInBackground: false,
        },
        mutations: {
            retry: 1,
        },
    },
});
