# Deployment Guide - HRMS Enterprise Platform

## 🚀 Quick Start

This guide covers deploying the HRMS Enterprise Platform to production.

## Prerequisites

- Node.js 18.x or higher
- npm or pnpm package manager
- Git for version control
- Production server or cloud platform account

## Environment Configuration

### 1. Environment Variables

Create a `.env.production` file:

```env
# Application
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_API_URL=https://api.your-domain.com

# Analytics
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id

# Feature Flags
NEXT_PUBLIC_ENABLE_AI_INSIGHTS=true
NEXT_PUBLIC_ENABLE_BIOMETRICS=true
NEXT_PUBLIC_ENABLE_GEO_FENCE=true
```

## Build Process

### 1. Install Dependencies

```bash
npm install --production
```

### 2. Build Application

```bash
npm run build
```

This creates an optimized production build in the `.next` directory.

### 3. Test Production Build Locally

```bash
npm start
```

Visit `http://localhost:3000` to verify the build.

## Deployment Options

### Option 1: Vercel (Recommended)

**Easiest deployment for Next.js applications**

1. Install Vercel CLI:

```bash
npm i -g vercel
```

2. Deploy:

```bash
vercel --prod
```

3. Configure custom domain in Vercel dashboard

**Advantages**:

- Zero configuration
- Automatic HTTPS
- Global CDN
- Serverless functions
- Automatic scaling

### Option 2: Docker

**For containerized deployments**

1. Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

2. Create `.dockerignore`:

```
node_modules
.next
.git
.gitignore
README.md
.env*.local
```

3. Build and run:

```bash
docker build -t hrms-enterprise .
docker run -p 3000:3000 hrms-enterprise
```

### Option 3: Traditional Server (PM2)

**For VPS or dedicated servers**

1. Install PM2:

```bash
npm install -g pm2
```

2. Create `ecosystem.config.js`:

```javascript
module.exports = {
  apps: [
    {
      name: "hrms-enterprise",
      script: "npm",
      args: "start",
      instances: "max",
      exec_mode: "cluster",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
```

3. Start application:

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Option 4: AWS (Elastic Beanstalk)

1. Install EB CLI:

```bash
pip install awsebcli
```

2. Initialize:

```bash
eb init -p node.js hrms-enterprise
```

3. Create environment:

```bash
eb create hrms-production
```

4. Deploy:

```bash
eb deploy
```

### Option 5: Azure (App Service)

1. Install Azure CLI

2. Create resource group:

```bash
az group create --name hrms-rg --location eastus
```

3. Create App Service plan:

```bash
az appservice plan create --name hrms-plan --resource-group hrms-rg --sku B1 --is-linux
```

4. Create web app:

```bash
az webapp create --resource-group hrms-rg --plan hrms-plan --name hrms-enterprise --runtime "NODE|18-lts"
```

5. Deploy:

```bash
az webapp deployment source config-local-git --name hrms-enterprise --resource-group hrms-rg
git remote add azure <deployment-url>
git push azure main
```

## Post-Deployment Checklist

### 1. Performance Optimization

- [ ] Enable compression (gzip/brotli)
- [ ] Configure CDN for static assets
- [ ] Set up caching headers
- [ ] Enable HTTP/2
- [ ] Optimize images (WebP format)

### 2. Security

- [ ] Enable HTTPS (SSL/TLS certificate)
- [ ] Configure CORS policies
- [ ] Set security headers
- [ ] Enable rate limiting
- [ ] Configure firewall rules
- [ ] Set up DDoS protection

### 3. Monitoring

- [ ] Set up application monitoring (New Relic, Datadog)
- [ ] Configure error tracking (Sentry)
- [ ] Enable performance monitoring
- [ ] Set up uptime monitoring
- [ ] Configure log aggregation

### 4. Backup & Recovery

- [ ] Set up automated backups
- [ ] Test restore procedures
- [ ] Configure disaster recovery plan
- [ ] Document rollback procedures

## Nginx Configuration

If using Nginx as reverse proxy:

```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Cache static assets
    location /_next/static {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location /public {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
```

## Performance Tuning

### 1. Next.js Configuration

Update `next.config.mjs`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  compress: true,
  poweredByHeader: false,

  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  experimental: {
    optimizeCss: true,
    optimizePackageImports: ["lucide-react", "recharts"],
  },

  headers: async () => [
    {
      source: "/:path*",
      headers: [
        {
          key: "X-DNS-Prefetch-Control",
          value: "on",
        },
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
        {
          key: "X-Frame-Options",
          value: "SAMEORIGIN",
        },
        {
          key: "X-Content-Type-Options",
          value: "nosniff",
        },
        {
          key: "X-XSS-Protection",
          value: "1; mode=block",
        },
      ],
    },
  ],
};

export default nextConfig;
```

### 2. Database Optimization

- Use connection pooling
- Implement query caching
- Add database indexes
- Optimize slow queries
- Use read replicas for scaling

### 3. Caching Strategy

- Implement Redis for session storage
- Cache API responses
- Use CDN for static assets
- Enable browser caching
- Implement service worker for offline support

## Scaling Considerations

### Horizontal Scaling

1. **Load Balancer**: Distribute traffic across multiple instances
2. **Auto-scaling**: Configure based on CPU/memory metrics
3. **Session Management**: Use Redis for shared sessions
4. **Database**: Implement read replicas

### Vertical Scaling

1. **Increase server resources** (CPU, RAM)
2. **Optimize Node.js** heap size
3. **Enable clustering** with PM2

## Monitoring & Alerts

### Key Metrics to Monitor

- Response time (p50, p95, p99)
- Error rate
- Request rate
- CPU usage
- Memory usage
- Database connections
- Cache hit rate

### Alert Thresholds

- Response time > 2s
- Error rate > 1%
- CPU usage > 80%
- Memory usage > 85%
- Disk usage > 90%

## Rollback Procedure

1. **Identify issue** in production
2. **Stop deployment** if in progress
3. **Revert to previous version**:

   ```bash
   # Vercel
   vercel rollback

   # Docker
   docker pull hrms-enterprise:previous-tag
   docker-compose up -d

   # PM2
   pm2 reload ecosystem.config.js --update-env
   ```

4. **Verify rollback** successful
5. **Investigate root cause**
6. **Fix and redeploy**

## Maintenance Windows

- Schedule during low-traffic periods
- Notify users in advance
- Keep maintenance window < 30 minutes
- Have rollback plan ready
- Monitor closely post-deployment

## Support & Troubleshooting

### Common Issues

**Issue**: Application not starting

- Check Node.js version
- Verify environment variables
- Check port availability
- Review error logs

**Issue**: Slow performance

- Check database queries
- Review API response times
- Verify CDN configuration
- Check server resources

**Issue**: Memory leaks

- Monitor heap usage
- Review event listeners
- Check for circular references
- Use memory profiling tools

## Contact

For deployment support:

- Email: devops@company.com
- Slack: #hrms-deployment
- On-call: +1-XXX-XXX-XXXX

---

**Last Updated**: January 2025
