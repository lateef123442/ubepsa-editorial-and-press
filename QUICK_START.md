# UPEBSA Platform - Quick Start Guide

## ⚡ Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment
Create a `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/upebsa_editorial
JWT_SECRET=my-super-secret-key-change-this
JWT_REFRESH_SECRET=another-secret-key-for-refresh
PORT=5000
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@upebsa.com
ADMIN_PASSWORD=Admin@123456
```

### Step 3: Start the Application
```bash
npm run dev
```

The application will start:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

### Step 4: Login as Admin
1. Open http://localhost:5173/login
2. Use credentials:
   - Email: `admin@upebsa.com`
   - Password: `Admin@123456`

### Step 5: Explore the Platform

**As Admin:**
1. Go to Admin Dashboard
2. Create your first category
3. Create a writer account
4. Review and approve articles
5. Manage the entire platform

**As Writer:**
1. Login with writer credentials
2. Go to Writer Dashboard  
3. Create your first article
4. Submit for approval
5. Track article status

## 🎯 Key Features to Test

### 1. Article Workflow
- Writer creates article → Draft
- Writer submits → Pending
- Admin approves → Approved
- Admin publishes → Published on site

### 2. User Management
- Admin creates writers
- Admin suspends/activates users
- Role-based access control

### 3. Content Management
- Categories with colors
- Featured articles
- Image uploads
- Rich text editing

### 4. Public Site
- Homepage with featured articles
- Article browsing and search
- Gallery
- Contact form

## 📖 Complete Feature List

✅ JWT Authentication with refresh tokens
✅ Role-based access (Admin/Writer)
✅ Article approval workflow
✅ Rich text editor
✅ Image upload
✅ Category management
✅ Gallery management
✅ User management
✅ Analytics dashboard
✅ SEO optimization
✅ Responsive design
✅ Security features (Helmet, rate limiting)
✅ Email notifications (contact form)

## 🚀 Deployment Ready

The platform is production-ready and can be deployed to:
- Heroku
- Railway
- Render
- DigitalOcean
- AWS
- Any Node.js hosting

See `README.md` for detailed deployment instructions.

## 💡 Tips

1. **Change default password immediately** after first login
2. **Configure email** for contact form to work
3. **Use MongoDB Atlas** for cloud database
4. **Set strong JWT secrets** in production
5. **Enable HTTPS** in production

## 🆘 Troubleshooting

**MongoDB not connecting?**
- Check if MongoDB is running: `mongod`
- Or use MongoDB Atlas cloud URL

**Can't log in?**
- Check console for errors
- Verify .env file is created
- Ensure MongoDB is running

**Images not uploading?**
- Check `public/uploads` directory exists
- Verify file permissions

**Port already in use?**
- Change PORT in .env
- Or kill process on port 5000

## 📚 Next Steps

1. Read the complete `README.md`
2. Customize the design
3. Add your branding
4. Configure email service
5. Deploy to production
6. Share with your team!

---

**You're all set! Happy publishing! 🎉**
