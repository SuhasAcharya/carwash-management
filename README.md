# 🚗 Car Wash Management System

A modern, full-stack car wash management application built with Next.js 15, React 19, and PostgreSQL. Features a comprehensive loyalty system, WhatsApp integration, and real-time analytics.

## ✨ Features

### 🎯 Core Functionality
- **Customer Management**: Register and manage customers with multiple vehicles
- **Wash Tracking**: Record and track all wash services
- **Loyalty System**: Star-based loyalty with configurable tiers (Bronze, Silver, Gold, Platinum, Diamond)
- **WhatsApp Integration**: Send professional receipts directly to customers
- **Real-time Analytics**: Dashboard with growth metrics and trends

### 🏆 Loyalty System
- **Star-based tracking**: 1 star per wash for each vehicle
- **Configurable tiers**: Set custom benefits and requirements
- **Free wash eligibility**: Automatic free wash based on tier benefits
- **Progress tracking**: Visual progress indicators for each customer

### 📊 Analytics & Reporting
- **Real-time dashboard**: Live metrics and growth indicators
- **Customer analytics**: Detailed customer insights and behavior
- **Revenue tracking**: Comprehensive financial reporting
- **Trend analysis**: Daily, weekly, and monthly trends

### 💬 WhatsApp Integration
- **Professional receipts**: Automated receipt generation
- **Direct messaging**: Send receipts via WhatsApp
- **QR code generation**: Easy sharing and tracking

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **Tailwind CSS v4** - Modern CSS framework
- **React Query v5** - Data fetching and caching
- **Zustand** - Lightweight state management
- **Lucide React** - Beautiful icons

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **PostgreSQL** - Robust relational database
- **Prisma** - Type-safe database ORM
- **React Hook Form** - Form management with validation

### Development Tools
- **Turbopack** - Fast bundler for development
- **ESLint** - Code linting and formatting
- **Prisma Studio** - Database management interface

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SuhasAcharya/carwash-management.git
   cd carwash-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Configure your `.env.local`:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/carwash_db"
   NEXTAUTH_SECRET="your-secret-key"
   ```

4. **Set up the database**
   ```bash
   npx prisma migrate dev --name init
   npx prisma db seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open Prisma Studio** (optional)
   ```bash
   npx prisma studio
   ```

## 📁 Project Structure

```
moto-wash/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.js          # Root layout
│   └── page.js            # Home page
├── components/            # React components
│   ├── CustomerForm.js    # Customer registration
│   ├── CustomerList.js    # Customer management
│   ├── WashForm.js        # Wash recording
│   ├── WashList.js        # Wash history
│   ├── DashboardStats.js  # Analytics dashboard
│   └── LoyaltyManagement.js # Loyalty system
├── lib/                   # Utility functions
│   ├── prisma.js          # Database client
│   └── whatsapp.js        # WhatsApp integration
├── prisma/                # Database schema
│   ├── schema.prisma      # Database models
│   └── migrations/        # Database migrations
└── scripts/               # Utility scripts
    └── seed-loyalty-tiers.js # Default loyalty tiers
```

## 🗄️ Database Schema

### Core Models
- **Customer**: Customer information and contact details
- **Vehicle**: Vehicle registration with loyalty tracking
- **Wash**: Wash service records with details
- **LoyaltyTier**: Configurable loyalty tiers and benefits

### Key Features
- **Multi-vehicle support**: Each customer can have multiple vehicles
- **Star-based loyalty**: Independent loyalty tracking per vehicle
- **Flexible tier system**: Configurable benefits and requirements
- **Audit trail**: Complete history of all transactions

## 🎨 UI/UX Features

### Modern Design
- **Responsive layout**: Works perfectly on all devices
- **Dark/light mode**: Automatic theme switching
- **Smooth animations**: Enhanced user experience
- **Accessible design**: WCAG compliant components

### User Experience
- **Intuitive navigation**: Easy-to-use interface
- **Real-time updates**: Live data without page refreshes
- **Search and filtering**: Advanced data exploration
- **Mobile-first**: Optimized for mobile devices

## 🔧 Configuration

### Loyalty System
Configure loyalty tiers in the Loyalty Management section:
- Set tier names and colors
- Define star requirements
- Configure benefits (e.g., "Free premium wash every 5 washes")
- Enable/disable tiers

### WhatsApp Integration
Set up WhatsApp integration for receipt sending:
- Configure WhatsApp Business API credentials
- Customize receipt templates
- Set up automatic sending

## 📈 Analytics Dashboard

### Key Metrics
- **Total customers**: Customer growth over time
- **Total washes**: Service volume tracking
- **Revenue**: Financial performance
- **Loyalty progress**: Tier distribution and engagement

### Visualizations
- **Growth charts**: Trend analysis
- **Customer distribution**: Geographic and demographic insights
- **Service breakdown**: Wash type and pricing analysis
- **Loyalty engagement**: Tier progression tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation in the `/docs` folder
- Review the API documentation

## 🔮 Roadmap

### Planned Features
- [ ] Mobile app (React Native)
- [ ] Advanced reporting
- [ ] SMS notifications
- [ ] Payment integration
- [ ] Staff management
- [ ] Inventory tracking
- [ ] Multi-location support

### Performance Improvements
- [ ] Caching optimization
- [ ] Database query optimization
- [ ] Image optimization
- [ ] Bundle size reduction

---

**Built with ❤️ using Next.js 15 and modern web technologies**
