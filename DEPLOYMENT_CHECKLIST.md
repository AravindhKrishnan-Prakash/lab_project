# 🚀 Deployment Checklist - PSG Lab Track

## Pre-Deployment Checklist

### 📋 Backend Preparation

- [ ] **Environment Variables**
  - [ ] Update `DB_HOST` to production database host
  - [ ] Update `DB_PASSWORD` with strong password
  - [ ] Generate new `JWT_SECRET` (use: `openssl rand -base64 32`)
  - [ ] Set `NODE_ENV=production`
  - [ ] Update `CORS_ORIGIN` to production frontend URL

- [ ] **Database**
  - [ ] Create production PostgreSQL database
  - [ ] Run migrations: `npm run migrate`
  - [ ] Seed initial data (optional): `npm run seed`
  - [ ] Set up database backups
  - [ ] Configure connection pooling

- [ ] **Security**
  - [ ] Change all default passwords
  - [ ] Enable HTTPS/SSL
  - [ ] Configure firewall rules
  - [ ] Set up rate limiting
  - [ ] Enable security headers

- [ ] **Build & Test**
  - [ ] Run `npm run build`
  - [ ] Test production build locally
  - [ ] Verify all API endpoints work
  - [ ] Check error handling

### 📋 Frontend Preparation

- [ ] **Environment Variables**
  - [ ] Update `VITE_API_URL` to production API URL
  - [ ] Verify HTTPS is used

- [ ] **Build & Optimize**
  - [ ] Run `npm run build`
  - [ ] Test production build: `npm run preview`
  - [ ] Verify all routes work
  - [ ] Check responsive design
  - [ ] Test on different browsers

- [ ] **Assets**
  - [ ] Optimize images
  - [ ] Minify CSS/JS (done by Vite)
  - [ ] Enable gzip compression

---

## Deployment Options

### Option 1: Traditional VPS (DigitalOcean, AWS EC2, etc.)

#### Backend Deployment

1. **Setup Server**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Install PM2 (Process Manager)
sudo npm install -g pm2
```

2. **Deploy Backend**
```bash
# Clone repository
git clone <your-repo-url>
cd psg-lab-track/backend

# Install dependencies
npm install

# Create .env file
nano .env
# (Add production environment variables)

# Build
npm run build

# Run migrations
npm run migrate

# Start with PM2
pm2 start dist/server.js --name psg-lab-track-api
pm2 save
pm2 startup
```

3. **Setup Nginx Reverse Proxy**
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

4. **Enable SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d api.yourdomain.com
```

#### Frontend Deployment

1. **Build Frontend**
```bash
cd psg-lab-track
npm run build
```

2. **Deploy to Nginx**
```bash
# Copy build files
sudo cp -r dist/* /var/www/html/

# Nginx config
sudo nano /etc/nginx/sites-available/default
```

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

3. **Enable SSL**
```bash
sudo certbot --nginx -d yourdomain.com
```

---

### Option 2: Heroku

#### Backend on Heroku

1. **Create Heroku App**
```bash
heroku create psg-lab-track-api
```

2. **Add PostgreSQL**
```bash
heroku addons:create heroku-postgresql:hobby-dev
```

3. **Set Environment Variables**
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret-key
heroku config:set CORS_ORIGIN=https://your-frontend-url.com
```

4. **Create Procfile**
```
web: npm start
release: npm run migrate
```

5. **Deploy**
```bash
git push heroku main
```

#### Frontend on Vercel/Netlify

**Vercel:**
```bash
npm install -g vercel
vercel --prod
```

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

### Option 3: Docker Deployment

#### Create Dockerfile (Backend)
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 5000

CMD ["npm", "start"]
```

#### Create docker-compose.yml
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:14
    environment:
      POSTGRES_DB: psg_lab_track
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - DB_HOST=postgres
      - DB_PORT=5432
      - DB_NAME=psg_lab_track
      - DB_USER=postgres
      - DB_PASSWORD=${DB_PASSWORD}
      - JWT_SECRET=${JWT_SECRET}
      - CORS_ORIGIN=${CORS_ORIGIN}
    depends_on:
      - postgres

  frontend:
    build: .
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  postgres_data:
```

#### Deploy
```bash
docker-compose up -d
```

---

## Post-Deployment Checklist

### 🔍 Testing

- [ ] **Functionality Tests**
  - [ ] User login works
  - [ ] Equipment CRUD operations work
  - [ ] QR code generation works
  - [ ] QR code scanning works
  - [ ] Verification system works
  - [ ] Dashboard loads correctly
  - [ ] Reports generate properly

- [ ] **Performance Tests**
  - [ ] Page load times < 3 seconds
  - [ ] API response times < 500ms
  - [ ] Database queries optimized
  - [ ] No memory leaks

- [ ] **Security Tests**
  - [ ] HTTPS enabled
  - [ ] JWT tokens working
  - [ ] Password hashing working
  - [ ] SQL injection prevention
  - [ ] XSS prevention
  - [ ] CORS configured correctly

### 📊 Monitoring Setup

- [ ] **Application Monitoring**
  - [ ] Set up error logging (Sentry, LogRocket)
  - [ ] Configure uptime monitoring (UptimeRobot)
  - [ ] Set up performance monitoring (New Relic, DataDog)

- [ ] **Database Monitoring**
  - [ ] Configure automated backups
  - [ ] Set up query performance monitoring
  - [ ] Monitor disk space

- [ ] **Alerts**
  - [ ] Server down alerts
  - [ ] High error rate alerts
  - [ ] Database connection alerts
  - [ ] Disk space alerts

### 🔐 Security Hardening

- [ ] **Server Security**
  - [ ] Disable root login
  - [ ] Configure firewall (UFW)
  - [ ] Install fail2ban
  - [ ] Keep system updated

- [ ] **Application Security**
  - [ ] Rate limiting enabled
  - [ ] Security headers configured
  - [ ] Input validation working
  - [ ] File upload restrictions

- [ ] **Database Security**
  - [ ] Strong passwords
  - [ ] Limited user permissions
  - [ ] Encrypted connections
  - [ ] Regular backups

### 📝 Documentation

- [ ] **Update Documentation**
  - [ ] Production URLs documented
  - [ ] Deployment process documented
  - [ ] Backup/restore procedures documented
  - [ ] Troubleshooting guide updated

- [ ] **User Documentation**
  - [ ] User manual created
  - [ ] Admin guide created
  - [ ] FAQ updated
  - [ ] Video tutorials (optional)

### 👥 Team Handover

- [ ] **Access & Credentials**
  - [ ] Server access provided
  - [ ] Database credentials shared (securely)
  - [ ] Admin accounts created
  - [ ] API keys documented

- [ ] **Training**
  - [ ] Admin training completed
  - [ ] User training completed
  - [ ] Support team briefed

---

## Maintenance Schedule

### Daily
- [ ] Check error logs
- [ ] Monitor server resources
- [ ] Verify backups completed

### Weekly
- [ ] Review performance metrics
- [ ] Check security alerts
- [ ] Update dependencies (if needed)

### Monthly
- [ ] Security audit
- [ ] Database optimization
- [ ] Backup restoration test
- [ ] Performance review

### Quarterly
- [ ] Major updates review
- [ ] User feedback analysis
- [ ] Feature planning
- [ ] Disaster recovery drill

---

## Rollback Plan

### If Deployment Fails

1. **Immediate Actions**
   - Revert to previous version
   - Restore database backup
   - Notify users of downtime

2. **Investigation**
   - Check error logs
   - Review deployment steps
   - Identify root cause

3. **Fix & Redeploy**
   - Fix identified issues
   - Test in staging
   - Deploy again

### Database Rollback
```bash
# Restore from backup
psql -U postgres psg_lab_track < backup.sql

# Or use pg_restore
pg_restore -U postgres -d psg_lab_track backup.dump
```

---

## Support Contacts

- **Server Admin**: [Contact Info]
- **Database Admin**: [Contact Info]
- **Application Support**: [Contact Info]
- **Emergency Contact**: [Contact Info]

---

## Success Criteria

✅ Application accessible via HTTPS  
✅ All features working correctly  
✅ Performance meets requirements  
✅ Security measures in place  
✅ Monitoring configured  
✅ Backups automated  
✅ Documentation complete  
✅ Team trained  

---

**Deployment Date**: _______________  
**Deployed By**: _______________  
**Verified By**: _______________  
**Sign-off**: _______________
