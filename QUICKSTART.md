# Quick Start Guide - HRMS Enterprise Platform

## 🚀 Get Up and Running in 5 Minutes

### Prerequisites

Ensure you have the following installed:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** or **pnpm** package manager
- **Git** for version control

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd hrms-enterprise
```

### Step 2: Install Dependencies

```bash
npm install
```

Or if using pnpm:

```bash
pnpm install
```

### Step 3: Run Development Server

```bash
npm run dev
```

The application will start at **http://localhost:3000**

### Step 4: Explore the Platform

Open your browser and navigate to:

- **Dashboard**: http://localhost:3000/dashboard
- **Recruitment**: http://localhost:3000/recruitment
- **Attendance**: http://localhost:3000/attendance
- **Payroll**: http://localhost:3000/payroll

## 📁 Project Structure

```
hrms-enterprise/
├── app/                    # Next.js App Router
│   ├── dashboard/         # Dashboard module
│   ├── recruitment/       # Recruitment ATS
│   ├── requisition/       # Approval workflow
│   ├── onboarding/        # Employee onboarding
│   ├── attendance/        # Time & attendance
│   ├── payroll/           # Payroll processing
│   ├── reports/           # Business intelligence
│   ├── compliance/        # Regulatory management
│   ├── directory/         # Employee directory
│   ├── settings/          # System settings
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
│
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── sidebar-nav.tsx   # Navigation sidebar
│   ├── command-bar.tsx   # Top command bar
│   ├── kpi-card.tsx      # KPI card component
│   ├── india-map.tsx     # India map visualization
│   ├── risk-heatmap.tsx  # Risk matrix
│   ├── ai-audit-panel.tsx # AI insights
│   ├── action-center.tsx  # Action center
│   └── activity-stream.tsx # Activity feed
│
├── lib/                   # Utility functions
│   └── utils.ts          # Helper functions
│
├── public/               # Static assets
│   ├── icons/           # App icons
│   └── images/          # Images
│
├── README.md             # Main documentation
├── FEATURES.md           # Feature documentation
├── DEPLOYMENT.md         # Deployment guide
└── package.json          # Dependencies
```

## 🎨 Key Features Overview

### 1. Dashboard (`/dashboard`)

- 6 KPI cards with real-time metrics
- Interactive India map
- Attendance & payroll charts
- AI audit intelligence
- Risk heatmap
- Action center
- Live activity stream

### 2. Recruitment (`/recruitment`)

- Kanban pipeline (drag-and-drop)
- Analytics dashboard
- Job postings management
- Candidate database
- Interview scheduler

### 3. Attendance (`/attendance`)

- Real-time punch tracking
- Biometric integration
- Geo-fence monitoring
- Leave management
- Compliance metrics

### 4. Payroll (`/payroll`)

- Salary processing
- Disbursement tracking
- Cost analytics
- Statutory reports

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

## 🎯 Quick Navigation

### Main Routes

- `/dashboard` - Executive dashboard
- `/recruitment` - Applicant tracking
- `/requisition` - Approval workflow
- `/onboarding` - Employee onboarding
- `/attendance` - Time tracking
- `/payroll` - Salary management
- `/reports` - Business intelligence
- `/compliance` - Regulatory management
- `/directory` - Employee directory
- `/settings` - System configuration

## 🎨 Theme Customization

The platform uses a dual-theme system:

### Dark Theme (Default)

Enterprise-grade dark theme with sky-blue accents

### Light Theme

Pristine light theme for daytime use

Toggle theme in Settings → Appearance

## 📊 Sample Data

The application comes with realistic sample data:

- **12,847** employees
- **800+** store locations
- **₹24.8 Cr** monthly payroll
- **127** open requisitions
- **34** active onboardings

## 🔧 Configuration

### Environment Variables

Create `.env.local` for local development:

```env
# Optional: Analytics
NEXT_PUBLIC_ANALYTICS_ID=your-id

# Optional: API endpoints
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Customization

1. **Colors**: Edit `app/globals.css`
2. **Components**: Modify files in `components/`
3. **Routes**: Add pages in `app/`
4. **Data**: Update mock data in respective page files

## 📱 Responsive Design

The platform is fully responsive:

- **Desktop**: Full feature set (>1280px)
- **Tablet**: Optimized layout (768-1280px)
- **Mobile**: Essential features (<768px)

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
PORT=3001 npm run dev
```

### Module Not Found

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### Build Errors

```bash
# Clean build
rm -rf .next
npm run build
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Recharts](https://recharts.org/)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📞 Support

- **Documentation**: See README.md and FEATURES.md
- **Issues**: Create a GitHub issue
- **Email**: support@company.com

## 🎓 Next Steps

1. ✅ Explore the dashboard
2. ✅ Check out each module
3. ✅ Review the code structure
4. ✅ Customize for your needs
5. ✅ Deploy to production

---

**Happy Coding! 🚀**
