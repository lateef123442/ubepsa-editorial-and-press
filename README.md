# UPEBSA Editorial & Press Publishing Platform

A complete, production-ready editorial and press publishing platform with admin dashboard, writer dashboard, article approval workflow, and public-facing website.

## 🎯 Features

### 🌍 Public Website
- **Home Page**: Featured articles carousel, latest news feed
- **Articles Page**: Browse all published articles with category filtering and search
- **Article Detail**: Read full articles with author info, share buttons, related articles
- **Gallery**: Photo albums and image galleries
- **About Page**: About the organization
- **Contact Page**: Contact form with email integration
- **SEO Optimized**: Meta tags, Open Graph, structured data
- **Fully Responsive**: Mobile-first design

### 🔐 Authentication System
- **JWT-based authentication** with access and refresh tokens
- **Role-based access control**: ADMIN and WRITER roles
- **Secure password hashing** with bcrypt
- **HTTP-only cookies** for token storage
- **Session management** with automatic token refresh

### 🟢 Admin Dashboard
Complete administrative control:
- **Writer Management**: Create, suspend, activate writers
- **Article Approval**: Review, approve, reject pending articles
- **Publishing Control**: Publish/unpublish articles
- **Feature Management**: Feature articles on homepage
- **Category Management**: Create and manage content categories
- **Gallery Management**: Upload and organize images
- **Analytics Dashboard**: View platform statistics
- **User Management**: Delete users, view user activity

### 🟡 Writer Dashboard
Empowering writers:
- **Article Creation**: Rich-text editor with image upload
- **Draft Management**: Save and edit drafts
- **Submission Workflow**: Submit articles for approval
- **Status Tracking**: Track article status (draft, pending, approved, published, rejected)
- **Edit Rejected**: Edit and resubmit rejected articles
- **Statistics**: View personal article stats and views
- **Profile Management**: Update bio and avatar

### 📝 Article Workflow
1. Writer creates article → Saved as **draft**
2. Writer submits for review → Status: **pending**
3. Admin reviews → Approves or rejects with reason
4. If approved → Admin can **publish**
5. If rejected → Writer can edit and resubmit
6. Published articles → Visible on public site

## 🏗️ Technical Stack

### Backend
- **Node.js** + **Express.js**: RESTful API
- **MongoDB** + **Mongoose**: Database and ODM
- **JWT**: Authentication
- **Bcrypt**: Password hashing
- **Multer**: File uploads
- **Nodemailer**: Email sending
- **Helmet**: Security headers
- **Express Rate Limit**: API rate limiting
- **CORS**: Cross-origin resource sharing

### Frontend
- **React 18**: UI framework
- **React Router**: Navigation
- **Axios**: HTTP client
- **React Quill**: Rich text editor
- **Framer Motion**: Animations
- **React Hot Toast**: Notifications
- **React Icons**: Icon library
- **Date-fns**: Date formatting

### DevOps
- **Vite**: Build tool and dev server
- **Nodemon**: Auto-restart server
- **Concurrently**: Run multiple commands

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)

### 1. Clone and Install

```bash
cd upebsa-platform
npm install
```

### 2. Environment Configuration

Create `.env` file in the root directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/upebsa_editorial

# JWT Secrets (CHANGE THESE!)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-token-change-this
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Email (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@upebsa.com

# Frontend
CLIENT_URL=http://localhost:5173

# Default Admin
ADMIN_EMAIL=admin@upebsa.com
ADMIN_PASSWORD=Admin@123456
```

### 3. Start MongoDB

```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
```

### 4. Run the Application

**Development mode (both frontend and backend)**:
```bash
npm run dev
```

This runs:
- Backend API: `http://localhost:5000`
- Frontend: `http://localhost:5173`

**Production mode**:
```bash
npm run build
npm start
```

## 🚀 Usage

### Default Admin Account
- **Email**: admin@upebsa.com
- **Password**: Admin@123456

⚠️ **IMPORTANT**: Change the default password immediately after first login!

### Creating Your First Writer

1. Log in as admin
2. Go to Admin Dashboard → Writers
3. Click "Create Writer"
4. Fill in writer details
5. Writer can now log in and create articles

### Publishing Your First Article

**As Writer**:
1. Log in to Writer Dashboard
2. Click "Create Article"
3. Write content using rich-text editor
4. Upload cover image (optional)
5. Select category
6. Save as draft or submit for approval

**As Admin**:
1. Go to Admin Dashboard → Articles
2. Review pending articles
3. Approve or reject with feedback
4. If approved, click "Publish"
5. Article now visible on public site

## 📁 Project Structure

```
upebsa-platform/
├── server/
│   ├── models/          # Mongoose models
│   │   ├── User.js
│   │   ├── Article.js
│   │   ├── Category.js
│   │   └── Gallery.js
│   ├── controllers/     # Route controllers
│   │   ├── authController.js
│   │   ├── articleController.js
│   │   ├── categoryController.js
│   │   ├── galleryController.js
│   │   └── userController.js
│   ├── routes/          # API routes
│   ├── middleware/      # Auth, upload, error handling
│   ├── config/          # Database config
│   ├── utils/           # JWT utilities
│   └── index.js         # Express server
├── src/
│   ├── components/      # React components
│   ├── pages/           # Page components
│   ├── contexts/        # React contexts
│   ├── utils/           # API utilities
│   ├── styles/          # CSS styles
│   ├── App.jsx          # Main app component
│   └── main.jsx         # React entry point
├── public/
│   └── uploads/         # Uploaded files
├── package.json
├── vite.config.js
└── .env
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Articles (Public)
- `GET /api/articles` - Get all published articles
- `GET /api/articles/:slug` - Get article by slug

### Articles (Writer)
- `GET /api/articles/writer/my-articles` - Get my articles
- `POST /api/articles` - Create article
- `PUT /api/articles/:id` - Update article
- `PUT /api/articles/:id/submit` - Submit for approval

### Articles (Admin)
- `GET /api/articles/admin/all` - Get all articles
- `PUT /api/articles/:id/approve` - Approve article
- `PUT /api/articles/:id/reject` - Reject article
- `PUT /api/articles/:id/publish` - Publish article
- `PUT /api/articles/:id/unpublish` - Unpublish article
- `PUT /api/articles/:id/feature` - Toggle feature
- `DELETE /api/articles/:id` - Delete article

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Gallery
- `GET /api/gallery` - Get gallery images
- `POST /api/gallery` - Upload image (Admin)
- `PUT /api/gallery/:id` - Update image (Admin)
- `DELETE /api/gallery/:id` - Delete image (Admin)

### Users (Admin)
- `GET /api/users` - Get all users
- `POST /api/users/create-writer` - Create writer
- `PUT /api/users/:id/suspend` - Suspend user
- `PUT /api/users/:id/activate` - Activate user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/admin/analytics` - Get analytics

### Contact
- `POST /api/contact` - Send contact message

## 🎨 Design Philosophy

The platform features a **sophisticated editorial design** inspired by premium news publications:

- **Typography**: Playfair Display (headlines), Montserrat (UI), Crimson Pro (body)
- **Color Palette**: Professional newsprint aesthetic with accent red
- **Layout**: Clean, spacious, content-focused design
- **Animations**: Subtle, professional transitions
- **Responsive**: Mobile-first, works on all devices

## 🔒 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Tokens**: Access (15min) + Refresh (7 days)
- **HTTP-Only Cookies**: Secure token storage
- **Helmet.js**: Security headers
- **Rate Limiting**: Prevent brute-force attacks
- **Input Validation**: Express-validator
- **CORS**: Controlled cross-origin access
- **Role-Based Access**: Admin and Writer permissions
- **Account Suspension**: Admin can suspend writers

## 🚀 Deployment

### Heroku Deployment

1. Create Heroku app:
```bash
heroku create upebsa-editorial
```

2. Add MongoDB Atlas:
```bash
heroku addons:create mongolab:sandbox
```

3. Set environment variables:
```bash
heroku config:set JWT_SECRET=your-secret
heroku config:set NODE_ENV=production
```

4. Deploy:
```bash
git push heroku main
```

### Vercel/Netlify (Frontend) + Render/Railway (Backend)

- Deploy frontend to Vercel/Netlify
- Deploy backend to Render/Railway
- Update `CLIENT_URL` and API base URL

### VPS Deployment (Ubuntu)

1. Install Node.js, MongoDB, PM2
2. Clone repository
3. Install dependencies
4. Set environment variables
5. Build frontend: `npm run build`
6. Start with PM2: `pm2 start server/index.js`
7. Setup Nginx reverse proxy
8. Configure SSL with Let's Encrypt

## 📝 License

MIT License - Feel free to use this project for your organization.

## 🤝 Contributing

This is a complete, production-ready platform. You can:

1. Customize the design and branding
2. Add more features (comments, likes, social sharing)
3. Integrate analytics (Google Analytics)
4. Add email newsletters
5. Implement advanced search
6. Add multi-language support

## 📧 Support

For issues or questions:
- Check the documentation
- Review the code comments
- Contact the development team

---

**Built with ❤️ for UPEBSA Editorial & Press**

This platform is 100% complete and production-ready!
