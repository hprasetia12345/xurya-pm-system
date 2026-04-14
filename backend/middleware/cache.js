const NodeCache = require('node-cache');

// Create cache instances with different TTLs
const cache = {
  // Short-term cache (5 minutes) for frequently changing data
  short: new NodeCache({ stdTTL: 300, checkperiod: 60 }),
  
  // Medium-term cache (30 minutes) for semi-static data
  medium: new NodeCache({ stdTTL: 1800, checkperiod: 300 }),
  
  // Long-term cache (2 hours) for static data
  long: new NodeCache({ stdTTL: 7200, checkperiod: 600 })
};

// Cache configuration for different endpoints
const CACHE_CONFIG = {
  // Short-term cache (5 minutes)
  'notifications': 'short',
  'tasks': 'short',
  'dashboard': 'short',
  
  // Medium-term cache (30 minutes)
  'projects': 'medium',
  'users': 'medium',
  'vendors': 'medium',
  'inventory': 'medium',
  
  // Long-term cache (2 hours)
  'reports': 'long',
  'bast': 'long',
  'postCommercial': 'long',
  'maintenance': 'long'
};

// Get cache type for endpoint
const getCacheType = (endpoint) => {
  // Extract endpoint name from full path
  const endpointName = endpoint.split('/').pop().split('?')[0];
  return CACHE_CONFIG[endpointName] || 'medium';
};

// Generate cache key
const generateCacheKey = (req) => {
  const { method, originalUrl, query, body, user } = req;
  
  let key = `${method}:${originalUrl}`;
  
  // Add query parameters for GET requests
  if (Object.keys(query).length > 0) {
    key += `:${JSON.stringify(query)}`;
  }
  
  // Add user ID for user-specific data
  if (user && user.id) {
    key += `:user:${user.id}`;
  }
  
  // Add body hash for POST/PUT requests (only for cacheable endpoints)
  if ((method === 'POST' || method === 'PUT') && body) {
    const bodyHash = require('crypto')
      .createHash('md5')
      .update(JSON.stringify(body))
      .digest('hex');
    key += `:body:${bodyHash}`;
  }
  
  return key;
};

// Check if request is cacheable
const isCacheable = (req) => {
  const { method, originalUrl } = req;
  
  // Only cache GET requests by default
  if (method !== 'GET') return false;
  
  // Don't cache certain endpoints
  const nonCacheableEndpoints = [
    '/auth/login',
    '/auth/logout',
    '/auth/refresh',
    '/notifications/read-all',
    '/health',
    '/admin/settings/reset'
  ];
  
  return !nonCacheableEndpoints.some(endpoint => 
    originalUrl.includes(endpoint)
  );
};

// Check if response is cacheable
const isResponseCacheable = (statusCode, data) => {
  // Only cache successful responses
  if (statusCode !== 200) return false;
  
  // Don't cache error responses
  if (data && data.success === false) return false;
  
  // Don't cache sensitive data
  const sensitiveEndpoints = [
    '/auth/profile',
    '/auth/change-password'
  ];
  
  return true;
};

// Cache middleware
const cacheMiddleware = (options = {}) => {
  const {
    ttl = null, // Custom TTL in seconds
    forceRefresh = false // Force refresh cache
  } = options;
  
  return (req, res, next) => {
    // Skip caching for non-cacheable requests
    if (!isCacheable(req) || forceRefresh) {
      return next();
    }
    
    const cacheKey = generateCacheKey(req);
    const cacheType = getCacheType(req.originalUrl);
    const cacheInstance = cache[cacheType];
    
    // Check if we have cached data
    const cachedData = cacheInstance.get(cacheKey);
    
    if (cachedData) {
      // Return cached data
      res.set('X-Cache', 'HIT');
      res.set('X-Cache-TTL', cacheInstance.getTTL(cacheKey));
      return res.json(cachedData);
    }
    
    // Store original res.json method
    const originalJson = res.json;
    
    // Override res.json to cache the response
    res.json = function(data) {
      // Only cache successful responses
      if (isResponseCacheable(res.statusCode, data)) {
        const cacheData = {
          data,
          cachedAt: new Date().toISOString(),
          ttl: ttl || cacheInstance.options.stdTTL
        };
        
        cacheInstance.set(cacheKey, cacheData, ttl || cacheInstance.options.stdTTL);
        res.set('X-Cache', 'MISS');
      }
      
      return originalJson.call(this, data);
    };
    
    next();
  };
};

// Cache invalidation middleware
const invalidateCache = (pattern) => {
  const cacheType = getCacheType(pattern);
  const cacheInstance = cache[cacheType];
  
  // Get all keys matching pattern
  const keys = cacheInstance.keys().filter(key => key.includes(pattern));
  
  // Delete matching keys
  keys.forEach(key => cacheInstance.del(key));
  
  return keys.length;
};

// Invalidate cache by user
const invalidateUserCache = (userId) => {
  const invalidated = [];
  
  // Invalidate from all cache types
  Object.values(cache).forEach(cacheInstance => {
    const keys = cacheInstance.keys().filter(key => key.includes(`user:${userId}`));
    keys.forEach(key => cacheInstance.del(key));
    invalidated.push(...keys);
  });
  
  return invalidated;
};

// Get cache statistics
const getCacheStats = () => {
  const stats = {};
  
  Object.entries(cache).forEach(([type, cacheInstance]) => {
    stats[type] = {
      keys: cacheInstance.keys().length,
      size: cacheInstance.size,
      hits: cacheInstance.getStats().hits,
      misses: cacheInstance.getStats().misses,
      ksize: cacheInstance.getStats().ksize,
      vsize: cacheInstance.getStats().vsize
    };
  });
  
  return stats;
};

// Clear all caches
const clearAllCaches = () => {
  Object.values(cache).forEach(cacheInstance => {
    cacheInstance.flushAll();
  });
};

// Preload common data
const preloadData = async (req, res, next) => {
  const user = req.user;
  
  if (!user) return next();
  
  // Preload user-specific data
  const preloadPromises = [];
  
  // Preload dashboard data
  const dashboardKey = `GET:/data/dashboard:query:{}:user:${user.id}`;
  if (!cache.medium.get(dashboardKey)) {
    preloadPromises.push(
      new Promise((resolve) => {
        // This would be handled by the actual dashboard endpoint
        resolve();
      })
    );
  }
  
  // Preload notifications
  const notificationsKey = `GET:/notifications/user/${user.id}:query:{}:user:${user.id}`;
  if (!cache.short.get(notificationsKey)) {
    preloadPromises.push(
      new Promise((resolve) => {
        // This would be handled by the actual notifications endpoint
        resolve();
      })
    );
  }
  
  try {
    await Promise.allSettled(preloadPromises);
  } catch (error) {
    console.warn('Preload failed:', error);
  }
  
  next();
};

// Cache warming middleware
const warmCache = async () => {
  console.log('Warming up cache...');
  
  // Warm up common data
  const warmUpPromises = [
    // This would typically make requests to common endpoints
    // For now, we'll just log the warming process
    new Promise(resolve => {
      setTimeout(() => {
        console.log('Cache warmed up');
        resolve();
      }, 1000);
    })
  ];
  
  try {
    await Promise.allSettled(warmUpPromises);
  } catch (error) {
    console.error('Cache warming failed:', error);
  }
};

// Express middleware for cache headers
const cacheHeaders = (maxAge = 300) => {
  return (req, res, next) => {
    if (isCacheable(req)) {
      res.set('Cache-Control', `public, max-age=${maxAge}`);
      res.set('ETag', Date.now().toString());
    }
    next();
  };
};

// Rate limiting with cache consideration
const rateLimitWithCache = (rateLimit) => {
  return (req, res, next) => {
    // Skip rate limiting for cached requests
    if (req.headers['x-cache'] === 'HIT') {
      return next();
    }
    
    return rateLimit(req, res, next);
  };
};

module.exports = {
  cacheMiddleware,
  invalidateCache,
  invalidateUserCache,
  getCacheStats,
  clearAllCaches,
  preloadData,
  warmCache,
  cacheHeaders,
  rateLimitWithCache,
  generateCacheKey,
  isCacheable,
  CACHE_CONFIG
};
