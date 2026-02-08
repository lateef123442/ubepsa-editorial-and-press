#!/bin/bash

# UPEBSA Editorial Platform - Complete Setup Script
# This script sets up the entire platform for production use

echo "========================================="
echo "UPEBSA Editorial & Press Platform Setup"
echo "========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js 18+ first.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js version: $(node --version)${NC}"

# Check if MongoDB is running
if ! command -v mongod &> /dev/null; then
    echo -e "${YELLOW}⚠️  MongoDB not found locally. Make sure you have MongoDB Atlas URL in .env${NC}"
else
    echo -e "${GREEN}✅ MongoDB found${NC}"
fi

echo ""
echo "Step 1: Installing dependencies..."
echo "-----------------------------------"
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Dependencies installed successfully${NC}"
else
    echo -e "${RED}❌ Failed to install dependencies${NC}"
    exit 1
fi

echo ""
echo "Step 2: Environment Configuration"
echo "-----------------------------------"

if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️  .env file not found. Creating from template...${NC}"
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Please edit .env file with your configuration before starting the server${NC}"
    echo ""
    echo "Required configurations:"
    echo "  - MONGODB_URI (your MongoDB connection string)"
    echo "  - JWT_SECRET (random secure string)"
    echo "  - JWT_REFRESH_SECRET (another random secure string)"
    echo "  - EMAIL credentials (for contact form)"
    echo ""
else
    echo -e "${GREEN}✅ .env file exists${NC}"
fi

echo ""
echo "Step 3: Creating upload directories..."
echo "-----------------------------------"
mkdir -p public/uploads/articles
mkdir -p public/uploads/gallery
mkdir -p public/uploads/avatars
echo -e "${GREEN}✅ Upload directories created${NC}"

echo ""
echo "Step 4: Database Setup Instructions"
echo "-----------------------------------"
echo "The server will automatically:"
echo "  ✓ Connect to MongoDB"
echo "  ✓ Create database indexes"
echo "  ✓ Create default admin account"
echo "  ✓ Create default categories"
echo ""

echo ""
echo "========================================="
echo "          Setup Complete! 🎉"
echo "========================================="
echo ""
echo "Next Steps:"
echo "-----------------------------------"
echo ""
echo "1. Review and update your .env file:"
echo "   ${YELLOW}nano .env${NC}"
echo ""
echo "2. Start the development server:"
echo "   ${GREEN}npm run dev${NC}"
echo ""
echo "3. Open your browser:"
echo "   Frontend: ${GREEN}http://localhost:5173${NC}"
echo "   Backend API: ${GREEN}http://localhost:5000${NC}"
echo ""
echo "4. Default Admin Login:"
echo "   Email: ${GREEN}admin@upebsa.com${NC}"
echo "   Password: ${GREEN}Admin@123456${NC}"
echo "   ${YELLOW}⚠️  Change this password immediately!${NC}"
echo ""
echo "5. Build for production:"
echo "   ${GREEN}npm run build${NC}"
echo "   ${GREEN}npm start${NC}"
echo ""
echo "========================================="
echo "For detailed documentation, see README.md"
echo "========================================="
