# TerraVision - Complete Tech Stack

**Project**: Sustainable City Planner (TerraVision)  
**Version**: 1.0.0  
**Update Date**: March 2026

---

## 🏗️ Architecture Overview

```
TerraVision Architecture
├── Frontend (React + TypeScript)
├── AI/ML (Google Gemini)
├── Mapping (Leaflet.js)
├── Database (Firebase)
├── Build Tool (Vite)
└── Styling (Tailwind CSS)
```

---

## 📚 Core Technology Stack

### **Frontend Framework**

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | ^19.2.4 | UI library for component-based development |
| **React Router DOM** | ^7.13.0 | Client-side routing & navigation |
| **React DOM** | ^19.2.4 | React rendering engine |
| **TypeScript** | ~5.8.2 | Static type checking for JavaScript |

**Selection Rationale**: Modern React with built-in hooks support, excellent ecosystem, and strong TypeScript integration for production-ready applications.

---

### **UI/UX Libraries**

| Technology | Version | Purpose |
|------------|---------|---------|
| **Lucide React** | ^0.563.0 | Icon library (~500+ icons) |
| **Framer Motion** | ^12.29.2 | Animation & microinteractions |
| **Motion** | ^12.29.2 | Advanced motion primitives |
| **Tailwind CSS** | ^4.1.18 | Utility-first CSS framework |
| **Tailwind Merge** | ^3.4.0 | Smart class merging |
| **Tailwind Animate** | ^1.0.7 | Built-in animation utilities |
| **Class Variance Authority** | ^0.7.1 | Component variant management |
| **clsx** | ^2.1.1 | Conditional className builder |

**Design System**: Modern, responsive UI with smooth animations and consistent styling.

---

### **Geospatial & Mapping**

| Technology | Version | Purpose |
|------------|---------|---------|
| **Leaflet** | 1.9.4 | Open-source mapping library |
| **Leaflet Heat** | ^0.2.0 | Heatmap visualization plugin |
| **@types/leaflet.heat** | ^0.2.5 | TypeScript types for Leaflet Heat |
| **GeoJSON** | Native | Geospatial data format |

**Capabilities**:
- Interactive map rendering
- Multi-layer visualization (trees, solar, EV stations)
- Region-based click analysis
- Corridor path rendering
- Heatmap generation

---

### **Artificial Intelligence & ML**

| Technology | Version | Purpose |
|------------|---------|---------|
| **Google Gemini API** | Latest | Gen AI model for text/image analysis |
| **@google/genai** | ^1.39.0 | Official Google Generative AI SDK |
| **Gemini Models Used** | - | `gemini-2.5-flash` (text), `gemini-2.5-flash-image` (images) |

**AI Capabilities**:
- Green corridor planning & suggestions
- Street image transformation
- Vision-based photo analysis
- Region metrics analysis
- JSON-structured responses

---

### **Backend & Database**

| Technology | Version | Purpose |
|------------|---------|---------|
| **Firebase** | ^12.8.0 | Real-time database & authentication |
| **Firebase Admin** | ^13.6.0 | Backend admin SDK |
| **Firestore** | Included | NoSQL document database |
| **Firebase Auth** | Included | Authentication service |

**Features**:
- User authentication (email/password, social login)
- Real-time data synchronization
- Secure user profiles & preferences
- Document-based data model

---

### **Data Visualization**

| Technology | Version | Purpose |
|------------|---------|---------|
| **Recharts** | ^3.7.0 | React charting library |
| **Leaflet (Heatmap)** | 1.9.4 | Geospatial heat visualization |

**Visualizations**:
- AQI (Air Quality Index) charts
- Green score vs. heat score metrics
- Tree distribution heatmaps
- Impact metrics graphs
- Cost breakdown charts

---

### **Data Processing**

| Technology | Version | Purpose |
|------------|---------|---------|
| **xml2js** | ^0.6.2 | XML to JSON conversion |
| **COBE** | ^0.6.5 | 3D globe visualization |

**Use Cases**:
- RSS feed parsing (AQI data)
- GeoJSON processing
- Global visualization effects

---

### **Build Tools & Development**

| Technology | Version | Purpose |
|------------|---------|---------|
| **Vite** | ^6.2.0 | Build tool & dev server |
| **@vitejs/plugin-react** | ^5.0.0 | React plugin for Vite |
| **Tailwind CSS PostCSS** | ^4.1.18 | CSS processing |
| **PostCSS** | ^8.5.6 | CSS transformation tool |
| **Autoprefixer** | ^10.4.24 | Browser vendor prefixes |

**Development Features**:
- Lightning-fast HMR (Hot Module Replacement)
- Optimized build output
- Development server on port 3000
- Environment variable support (`VITE_`, `GEMINI_` prefixes)

**Build Output**:
- Optimized bundle: ~1.75MB
- Module transformation: ~1119 modules
- Production-ready dist folder

---

### **Type Safety & Linting**

| Technology | Version | Purpose |
|------------|---------|---------|
| **TypeScript** | ~5.8.2 | Static type checking |
| **@types/node** | ^22.14.0 | Node.js type definitions |
| **@types/leaflet.heat** | ^0.2.5 | Leaflet Heat types |

**Configuration** (tsconfig.json):
- Target: ES2022
- Module: ESNext
- JSX: react-jsx
- Strict mode enabled

---

## 📊 Dependency Tree

```
TerraVision
│
├─ UI Layer
│  ├─ React (^19.2.4)
│  ├─ Lucide React (^0.563.0)
│  └─ Tailwind CSS (^4.1.18)
│
├─ Animation Layer
│  ├─ Framer Motion (^12.29.2)
│  └─ Motion (^12.29.2)
│
├─ Mapping Layer
│  ├─ Leaflet (1.9.4)
│  └─ Leaflet Heat (^0.2.0)
│
├─ AI/ML Layer
│  └─ @google/genai (^1.39.0)
│
├─ Data Layer
│  ├─ Firebase (^12.8.0)
│  └─ xml2js (^0.6.2)
│
├─ Visualization Layer
│  └─ Recharts (^3.7.0)
│
├─ Routing
│  └─ React Router DOM (^7.13.0)
│
└─ Build & Tooling
   ├─ Vite (^6.2.0)
   └─ TypeScript (~5.8.2)
```

---

## 🎯 Feature-to-Technology Mapping

### **1. Interactive Map**
- **Leaflet** 1.9.4
- **React** components
- **GeoJSON** data format

### **2. Green Corridor Suggestion**
- **Google Gemini API** (gemini-2.5-flash)
- **@google/genai** SDK
- **Leaflet** for visualization

### **3. Street Transformation**
- **Google Gemini Image Generation** (gemini-2.5-flash-image)
- **Framer Motion** for before/after slider
- **File API** for image upload

### **4. Region Analytics**
- **GeoJSON** processing
- **Recharts** for visualization
- **TypeScript** for data models

### **5. User Authentication**
- **Firebase Auth**
- **React Router** for protected routes
- Session management

### **6. Cost Estimation**
- **TypeScript** calculations
- **Recharts** for breakdowns
- **Tailwind CSS** for UI

### **7. AQI Monitoring**
- **xml2js** for XML parsing
- **Recharts** for charts
- **Leaflet Heat** for spatial distribution

---

## 🔧 Development Workflow

### **Development Environment**
```bash
npm run dev              # Start Vite dev server on port 3000
npm run build            # Build for production
npm run preview          # Preview production build
```

### **File Structure**
```
src/
├─ components/          # UI components
├─ pages/              # Route pages
├─ services/           # API integration (Gemini, Firebase)
├─ config/             # Configuration files
├─ context/            # React Context (Auth, Theme)
├─ lib/                # Utilities
├─ public/
│  └─ data/            # GeoJSON datasets
└─ types.ts            # TypeScript type definitions
```

---

## 📦 Dependencies Summary

### **Production Dependencies** (17 total)
- **React Ecosystem**: react, react-dom, react-router-dom (3)
- **AI/ML**: @google/genai (1)
- **Mapping**: leaflet, leaflet.heat, @types/leaflet.heat (3)
- **Styling**: tailwind-merge, clsx, class-variance-authority (3)
- **Animation**: framer-motion, motion (2)
- **UI/Icons**: lucide-react (1)
- **Backend**: firebase, firebase-admin (2)
- **Visualization**: recharts, cobe (2)
- **Data**: xml2js (1)

### **Dev Dependencies** (10 total)
- **Build Tools**: vite, @vitejs/plugin-react (2)
- **Styling**: tailwindcss, @tailwindcss/postcss, postcss, autoprefixer, tailwindcss-animate, tw-animate-css (6)
- **Type Checking**: typescript, @types/node (2)

**Total**: 27 dependencies

---

## 🚀 Performance Metrics

| Metric | Value | Notes |
|--------|-------|-------|
| **Build Time** | ~5.2s | Production build |
| **Bundle Size** | ~2.37 kB (HTML) | Gzipped output |
| **Modules Transformed** | 1119 | Vite optimization |
| **Dev Server Port** | 3000 | Localhost |
| **Module Format** | ESNext | Modern JavaScript |

---

## 🔐 Security Features

| Feature | Technology | Purpose |
|---------|-----------|---------|
| **Authentication** | Firebase Auth | OAuth 2.0, email/password |
| **Type Safety** | TypeScript | Compile-time error prevention |
| **Environment Variables** | Vite env | API keys in `.env.local` |
| **CORS** | Browser native | API request validation |
| **Secure Headers** | Firebase | HTTPS enforcement |

---

## 🌐 Browser Compatibility

Targets **ES2022** with support for:
- ✅ Chrome 91+
- ✅ Firefox 89+
- ✅ Safari 15+
- ✅ Edge 91+

---

## 📱 Responsive Design

- **Tailwind CSS** responsive utilities
- **Mobile-first** approach
- **Breakpoints**: sm, md, lg, xl, 2xl
- **Touch-optimized** map interactions

---

## 🔄 API Integrations

| Service | Technology | Purpose |
|---------|-----------|---------|
| **Google Gemini** | @google/genai (v1.39.0) | AI analysis & generation |
| **Firebase** | firebase (v12.8.0) | Auth, database, storage |
| **Weather/AQI** | External API | XML feed parsing |
| **Geospatial** | GeoJSON | Map data format |

---

## 📊 Data Formats

| Format | Usage | Examples |
|--------|-------|----------|
| **GeoJSON** | Geospatial data | Trees, solar, EV stations |
| **JSON** | API responses | AI suggestions, metrics |
| **XML** | AQI feed | RSS weather data |
| **TypeScript Types** | Type safety | Custom interfaces |

---

## 🛠️ Configuration Files

```
project-root/
├─ vite.config.ts           # Vite build configuration
├─ tsconfig.json            # TypeScript configuration
├─ tailwind.config.js       # Tailwind CSS customization
├─ postcss.config.js        # PostCSS setup
├─ package.json             # Dependencies & scripts
├─ .env.local              # Environment variables (gitignored)
└─ index.html              # HTML entry point
```

---

## 🔌 External Services

| Service | Provider | Plan | Purpose |
|---------|----------|------|---------|
| **Generative AI** | Google Cloud | Paid | Gemini AI models |
| **Authentication** | Firebase | Free tier | User management |
| **Database** | Firestore | Free tier | Data storage |
| **Hosting** | (Optional) | - | Deployment |

---

## 📈 Scalability Considerations

### Current Optimizations
- ✅ Vite for fast builds
- ✅ React Router for code-splitting
- ✅ Firebase for real-time sync
- ✅ GeoJSON caching
- ✅ Lazy loading components

### Future Improvements
- [ ] Service Workers (PWA)
- [ ] Image optimization (next-gen formats)
- [ ] CDN integration
- [ ] GraphQL (vs REST)
- [ ] Database indexing

---

## 🧪 Testing Stack (Not Implemented)

**Recommended**:
- **Jest** - Unit testing
- **React Testing Library** - Component testing
- **Cypress** - E2E testing
- **Vitest** - Vite-native testing

---

## 📚 Documentation & Resources

| Technology | Docs |
|-----------|------|
| React | react.dev |
| TypeScript | typescriptlang.org |
| Vite | vitejs.dev |
| Leaflet | leafletjs.com |
| Tailwind CSS | tailwindcss.com |
| Firebase | firebase.google.com/docs |
| Google Gemini | ai.google.dev |

---

## 🎓 Technology Maturity

| Technology | Maturity | Production Ready |
|-----------|----------|------------------|
| React | Mature | ✅ Yes |
| TypeScript | Mature | ✅ Yes |
| Vite | Mature | ✅ Yes |
| Leaflet | Mature | ✅ Yes |
| Firebase | Mature | ✅ Yes |
| Tailwind CSS | Mature | ✅ Yes |
| Framer Motion | Mature | ✅ Yes |
| Google Gemini | Growing | ✅ Yes (with caution) |

---

## 🚀 Deployment Architecture

```
                    User Browser
                         │
                    ┌────▼────┐
                    │   Vite   │
                    │ (SPA)    │
                    └────┬────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
    ┌───▼───┐      ┌────▼────┐      ┌───▼─────┐
    │Google │      │Firebase  │      │GeoJSON  │
    │Gemini │      │ (Auth DB)│      │ (Data)  │
    └───────┘      └──────────┘      └─────────┘
```

---

## 💾 Storage & Persistence

| Data Type | Storage | Persistence |
|-----------|---------|------------|
| **User Data** | Firestore | Permanent |
| **Session** | Browser LocalStorage | Session-based |
| **GeoJSON** | `/public/data/` | Permanent (static) |
| **Images** | Firebase Storage | Permanent |
| **Cache** | Browser Cache | Automatic clear |

---

## 🔄 Build & Optimization

### Vite Optimizations
```typescript
// ESBuild target: ES2022
// Module strategy: ESNext
// Tree-shaking enabled
// CSS optimization enabled
// Image optimization available
```

### Bundle Analysis
- **HTML**: 2.37 kB (gzip)
- **JS**: ~1.2 MB (gzip ~400 kB)
- **CSS**: Inline + Tailwind purging
- **Total**: ~1.75 MB (development)

---

## 📝 Summary Table

| Category | Technology | Version |
|----------|-----------|---------|
| **Frontend Framework** | React | 19.2.4 |
| **Language** | TypeScript | 5.8.2 |
| **Build Tool** | Vite | 6.2.0 |
| **Styling** | Tailwind CSS | 4.1.18 |
| **Mapping** | Leaflet | 1.9.4 |
| **AI/ML** | Google Gemini | Latest |
| **Backend** | Firebase | 12.8.0 |
| **Animation** | Framer Motion | 12.29.2 |
| **Icons** | Lucide React | 0.563.0 |
| **Charts** | Recharts | 3.7.0 |
| **Routing** | React Router DOM | 7.13.0 |

---

## 🎯 Key Strengths

✅ **Modern Stack**: Latest React 19 with TypeScript  
✅ **Fast Development**: Vite with instant HMR  
✅ **Type-Safe**: Full TypeScript support  
✅ **AI-Powered**: Google Gemini integration  
✅ **Real-Time**: Firebase for live updates  
✅ **Beautiful UI**: Tailwind CSS + Framer Motion  
✅ **Geospatial**: Leaflet for mapping  
✅ **Scalable**: Component-based architecture  
✅ **Production-Ready**: Optimized builds  

---

## 📋 Checklist for Deployment

- [x] TypeScript compilation passes
- [x] Vite build completes successfully
- [x] Environment variables configured
- [x] Firebase project set up
- [x] Google Gemini API enabled
- [x] GeoJSON datasets in place
- [x] No console errors
- [ ] Testing suite configured
- [ ] Security audit completed
- [ ] Performance monitoring enabled

---

**Project Status**: ✅ Production Ready  
**Last Updated**: March 2026  
**Maintainer**: TerraVision Team
