# Production Deployment Checklist

## 🔐 Security

- [ ] Change default admin password
- [ ] Set strong JWT_SECRET (min 32 characters random string)
- [ ] Set strong JWT_REFRESH_SECRET (different from JWT_SECRET)
- [ ] Enable HTTPS/SSL certificate
- [ ] Set NODE_ENV=production
- [ ] Configure CORS for production domain only
- [ ] Review and adjust rate limiting settings
- [ ] Set secure cookie flags in production
- [ ] Remove any console.logs with sensitive data
- [ ] Enable Helmet.js security headers

## 🗄️ Database

- [ ] Use MongoDB Atlas or managed MongoDB service
- [ ] Set up database backups
- [ ] Create database indexes
- [ ] Set up monitoring and alerts
- [ ] Configure connection pooling
- [ ] Test database connection from production server

## 📧 Email

- [ ] Configure SMTP credentials (Gmail/SendGrid/AWS SES)
- [ ] Test contact form email delivery
- [ ] Set up email templates
- [ ] Configure email rate limiting
- [ ] Add email validation

## 🖼️ File Uploads

- [ ] Configure Cloudinary or AWS S3 for production file storage
- [ ] Set file size limits
- [ ] Configure allowed file types
- [ ] Set up CDN for faster delivery
- [ ] Implement image optimization

## 🌐 Domain & DNS

- [ ] Purchase and configure domain name
- [ ] Set up DNS records
- [ ] Configure SSL certificate
- [ ] Test domain resolution
- [ ] Set up www redirect

## ⚙️ Environment Variables

Production `.env` should include:

```env
# Server
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/upebsa

# JWT (Generate new strong secrets!)
JWT_SECRET=GENERATE_A_NEW_STRONG_32_CHARACTER_SECRET_HERE
JWT_REFRESH_SECRET=GENERATE_ANOTHER_DIFFERENT_SECRET_HERE
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=noreply@yourdomain.com

# URLs
CLIENT_URL=https://yourdomain.com

# Admin
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=CHANGE_THIS_IMMEDIATELY_AFTER_FIRST_LOGIN
```

## 🚀 Build & Deploy

- [ ] Run `npm run build` successfully
- [ ] Test production build locally with `npm start`
- [ ] Set up CI/CD pipeline (optional)
- [ ] Configure auto-deploy (optional)
- [ ] Set up health check endpoint
- [ ] Configure process manager (PM2/systemd)

## 📊 Monitoring

- [ ] Set up error logging (Sentry/LogRocket)
- [ ] Configure uptime monitoring
- [ ] Set up performance monitoring
- [ ] Create admin notification system
- [ ] Monitor database performance

## 🔄 Backup & Recovery

- [ ] Set up automated database backups
- [ ] Test database restore process
- [ ] Back up uploaded files
- [ ] Document recovery procedures
- [ ] Test disaster recovery plan

## 🧪 Testing

- [ ] Test all user workflows
- [ ] Test on different browsers
- [ ] Test on mobile devices
- [ ] Test image uploads
- [ ] Test article creation and approval
- [ ] Test authentication and authorization
- [ ] Load test with expected traffic

## 📱 Performance

- [ ] Enable gzip compression
- [ ] Set up CDN for static assets
- [ ] Optimize images
- [ ] Minify CSS and JavaScript
- [ ] Set cache headers
- [ ] Configure lazy loading for images

## 🔗 SEO

- [ ] Add meta tags to all pages
- [ ] Configure sitemap.xml
- [ ] Set up robots.txt
- [ ] Add Open Graph tags
- [ ] Test Google Search Console
- [ ] Add Google Analytics

## 📝 Documentation

- [ ] Document API endpoints
- [ ] Create user guides
- [ ] Write admin manual
- [ ] Document deployment process
- [ ] Create troubleshooting guide

## ✅ Final Checks

- [ ] All features work as expected
- [ ] No console errors in production
- [ ] SSL certificate is valid
- [ ] All links work correctly
- [ ] Forms submit successfully
- [ ] Images load properly
- [ ] Navigation works on all pages
- [ ] Mobile responsiveness verified
- [ ] Cross-browser compatibility confirmed

## 🎯 Post-Launch

- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Gather user feedback
- [ ] Plan feature updates
- [ ] Schedule regular maintenance
- [ ] Review security patches

## 🆘 Emergency Contacts

Document:
- [ ] Hosting provider support
- [ ] Database provider support  
- [ ] Domain registrar support
- [ ] Developer contact information
- [ ] System administrator contacts

---

## Quick Deployment Commands

### Heroku
```bash
heroku create your-app-name
heroku addons:create mongolab
git push heroku main
```

### Railway
```bash
railway login
railway init
railway up
```

### PM2 on VPS
```bash
npm run build
pm2 start server/index.js --name upebsa
pm2 save
pm2 startup
```

---

**Once everything is checked, you're ready to go live! 🚀**
