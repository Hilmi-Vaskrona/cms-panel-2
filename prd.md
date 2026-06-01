# Product Requirements Document (PRD)
## CMS Panel 2 - Simplified & Lightweight Edition
 
**Document Version:** 1.0  
**Last Updated:** May 28, 2026  
**Project Name:** cms-panel-2  
**Project Status:** Planning Phase
 
---
 
## 1. Executive Summary
 
cms-panel-2 adalah inisiatif untuk membuat ulang CMS panel dengan fokus pada **simplisitas, maintainability, dan performa** tanpa mengorbankan user interface dan user experience. Project ini mengadopsi arsitektur flat-structure yang mengurangi kompleksitas kode sambil tetap mempertahankan tampilan visual yang sama dengan cms-panel asli.
 
### Objectives
- ✅ Mengurangi kompleksitas struktur project
- ✅ Menghapus boilerplate dan dependency yang tidak perlu
- ✅ Meningkatkan maintainability dan scalability
- ✅ Mempercepat development dan onboarding developer baru
- ✅ Tetap mempertahankan UI/UX yang sama dengan cms-panel asli
---
 
## 2. Problem Statement
 
Project cms-panel saat ini memiliki beberapa masalah struktural yang mengganggu maintenance dan scalability:
 
### 2.1 Masalah Utama
 
| # | Masalah | Detail | Impact |
|---|---------|--------|--------|
| 1 | Terlalu Banyak File | ±30 file untuk 15 halaman (setiap route: page.tsx + section.tsx) | Navigasi project sulit, sulit track dependencies |
| 2 | Struktur Folder Kompleks | 10+ source folder: layout/, ui/, cms/, sections/, hooks/, lib/, services/, types/, utils/ | Confusion saat mencari file, import path panjang |
| 3 | Dead Code | File tidak terpakai: useAuth.ts, useFetch.ts, auth.service.ts, truncateText.ts | Technical debt, maintenance burden |
| 4 | Dependency Berlebihan | Banyak package diinstall tapi tidak digunakan aktif | Bloated bundle size, slow install |
| 5 | Mock Data Tersebar | Setiap section punya hardcoded data masing-masing | Tidak konsisten, sulit update |
| 6 | Komponen Over-engineered | Card component: twMerge, variant padding, banyak conditional | Kode kompleks, sulit dipahami |
 
---
 
## 3. Proposed Solution
 
### 3.1 Arsitektur Baru (Flat Structure)
 
Mengubah struktur project menjadi **flat dan sederhana** untuk meningkatkan readability dan maintainability.
 
#### Folder Structure
 
```
cms-panel-2/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── dashboard/page.tsx
│   ├── hero/page.tsx
│   ├── about/page.tsx
│   ├── alumni/page.tsx
│   ├── program/page.tsx
│   ├── pkl/page.tsx
│   ├── galeri/page.tsx
│   ├── testimoni/page.tsx
│   ├── berita/page.tsx
│   ├── partner/page.tsx
│   ├── pendaftaran/page.tsx
│   ├── kontak/page.tsx
│   ├── faq/page.tsx
│   ├── settings/page.tsx
│   └── users/page.tsx
│
├── components/
│   ├── Sidebar.tsx
│   ├── Navbar.tsx
│   ├── DashboardLayout.tsx
│   ├── PageHeader.tsx
│   ├── Card.tsx
│   ├── Button.tsx
│   ├── Badge.tsx
│   ├── Modal.tsx
│   ├── Input.tsx
│   ├── StatCard.tsx
│   ├── EmptyState.tsx
│   └── Skeleton.tsx
│
├── lib/
│   └── utils.ts
│
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```
 
### 3.2 Key Architectural Changes
 
#### 1. Remove Sections Layer
**Sebelum:**
```
dashboard/
├── page.tsx
└── DashboardSection.tsx
```
 
**Sesudah:**
```
dashboard/
└── page.tsx
```
 
**Benefit:**
- Mengurangi ±15 file
- Lebih cepat dicari (one-level navigation)
- Tidak ada unnecessary layer
---
 
#### 2. Flat Components Structure
**Sebelum:**
```
components/
├── ui/
├── layout/
├── cms/
└── sections/
```
 
**Sesudah:**
```
components/
├── Sidebar.tsx
├── Navbar.tsx
├── Card.tsx
├── Button.tsx
├── ... (semua flat)
```
 
**Benefit:**
- Import path lebih pendek: `import { Card } from '@/components'`
- Navigasi project lebih cepat
- Struktur lebih clean & predictable
---
 
#### 3. Consistent Layout Pattern
Semua halaman menggunakan pola layout yang konsisten:
 
```tsx
export default function DashboardPage() {
  return (
    <DashboardLayout>
      <PageHeader title="Dashboard" description="Overview" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Content */}
      </div>
    </DashboardLayout>
  );
}
```
 
**Benefit:**
- Konsistensi visual
- Mudah dipahami
- Reusable pattern
---
 
#### 4. Inline Mock Data
Mock data disimpan langsung di page component:
 
```tsx
const stats = [
  { label: 'Users', value: 1234 },
  { label: 'Posts', value: 567 },
];
```
 
**Benefit:**
- Simpel dan straightforward
- Cocok fase development awal
- Mengurangi over-engineering
---
 
#### 5. Simplified Components
Card component dibuat minimalis:
 
```tsx
// Sebelum (over-engineered)
<Card variant="elevated" padding="lg" className={cn(...)} />
 
// Sesudah (simple)
<Card className="p-6">
  {children}
</Card>
```
 
**Props:**
- `children` (ReactNode)
- `className` (string, optional)
- `title` (string, optional)
**Benefit:**
- Mudah dipahami
- Lebih fleksibel
- Kode lebih pendek
---
 
#### 6. Native CSS Animations
Menggunakan CSS animations native (dari globals.css) sebagai pengganti dependency besar:
 
**Animations:**
- `stagger-fade-in` - Fade in dengan stagger effect
- `slide-in` - Slide dari samping
- `bounce` - Bounce animation
**Notes:**
- Framer Motion tetap dipakai untuk animasi dashboard yang kompleks
- Mengurangi dependency yang tidak perlu
---
 
## 4. Technology Stack
 
### 4.1 Dependencies (Required)
 
| Package | Version | Fungsi | Install Command |
|---------|---------|--------|-----------------|
| Next.js | ^14.x | Framework utama | npm install next@latest |
| React | ^18.x | Core React | npm install react@latest |
| React DOM | ^18.x | React DOM | npm install react-dom@latest |
| TypeScript | ^5.x | Type safety | npm install typescript --save-dev |
| Tailwind CSS | ^3.x | Styling utility | npm install tailwindcss postcss autoprefixer |
| Lucide React | ^0.x | Icons library | npm install lucide-react |
| Framer Motion | ^10.x | Animasi dashboard | npm install framer-motion |
| CKEditor 5 | ^41.x | Rich text editor | npm install @ckeditor/ckeditor5-build-classic @ckeditor/ckeditor5-react |
 
### 4.2 Dependencies (NOT Used)
 
Berikut dependency yang **dihapus/tidak digunakan** karena unnecessary untuk versi sederhana:
 
- ❌ GSAP - Animasi terlalu kompleks
- ❌ AOS (Animate on Scroll) - Bisa pakai native CSS
- ❌ TipTap - CKEditor sudah cukup
- ❌ axios - Bisa pakai native fetch untuk API nanti
- ❌ react-query/TanStack Query - Skip dulu, pakai mock data
- ❌ react-fast-marquee - Jarang dipakai
- ❌ react-masonry-css - Bisa pakai CSS Grid
- ❌ react-icons - Gunakan Lucide React
- ❌ clsx - Gunakan Tailwind utility
- ❌ tailwind-merge - Tidak perlu untuk simple components
---
 
## 5. Features & Scope
 
### 5.1 Pages to Build (18 Pages)
 
| # | Route | Purpose | Components Used |
|---|-------|---------|-----------------|
| 1 | `/` | Root redirect | - |
| 2 | `/dashboard` | Dashboard overview | DashboardLayout, PageHeader, StatCard |
| 3 | `/hero` | Hero section editor | PageHeader, Card, Input, Button |
| 4 | `/about` | About section editor | PageHeader, Card, Input, CKEditor |
| 5 | `/alumni` | Alumni management | PageHeader, Card, Table, Button |
| 6 | `/program` | Program management | PageHeader, Card, Input, Button |
| 7 | `/pkl` | PKL management | PageHeader, Card, Input, Button |
| 8 | `/galeri` | Gallery management | PageHeader, Card, Image upload |
| 9 | `/testimoni` | Testimonial management | PageHeader, Card, Input, Button |
| 10 | `/berita` | News/Blog editor | PageHeader, Card, CKEditor, Input |
| 11 | `/partner` | Partner management | PageHeader, Card, Input, Button |
| 12 | `/pendaftaran` | Registration page editor | PageHeader, Card, Input, Toggle |
| 13 | `/kontak` | Contact page editor | PageHeader, Card, Input, CKEditor |
| 14 | `/faq` | FAQ management | PageHeader, Card, Input, Button |
| 15 | `/settings` | Global settings | PageHeader, Card, Input, Button |
| 16 | `/users` | User management | PageHeader, Card, Table, Button |
 
### 5.2 Core Components
 
| Component | Purpose | Props |
|-----------|---------|-------|
| **DashboardLayout** | Main layout wrapper | children, className |
| **Navbar** | Top navigation bar | - |
| **Sidebar** | Left navigation sidebar | - |
| **PageHeader** | Page title & description | title, description |
| **Card** | Content container | children, className, title |
| **Button** | Action button | children, onClick, variant, className |
| **Badge** | Status badge | children, variant, className |
| **Input** | Text input field | type, placeholder, value, onChange, className |
| **Modal** | Dialog/popup | isOpen, onClose, title, children |
| **StatCard** | Statistics card | label, value, icon, trend |
| **EmptyState** | Empty state display | title, description, icon |
| **Skeleton** | Loading skeleton | width, height, className |
 
### 5.3 Features & Capabilities
 
#### v1.0 (MVP)
- ✅ Dashboard with statistics
- ✅ 15 page editors (form-based)
- ✅ Rich text editor (CKEditor)
- ✅ Sidebar navigation
- ✅ Mock data (no backend)
- ✅ Responsive design (mobile-friendly)
- ✅ Basic animations
#### v2.0 (Future)
- 🔲 API integration (fetch real data)
- 🔲 Authentication & authorization
- 🔲 File upload (images, documents)
- 🔲 Database integration
- 🔲 Advanced filtering & search
- 🔲 Export to PDF/Excel
---
 
## 6. Design System
 
### 6.1 UI Remains the Same
 
Walaupun struktur backend disederhanakan, **UI dan UX tetap sama** dengan cms-panel asli:
 
- ✅ Sidebar design sama
- ✅ Navbar design sama
- ✅ Badge styles sama
- ✅ Button variants sama
- ✅ Card layouts sama
- ✅ Color scheme sama
- ✅ Typography sama
- ✅ Spacing & layout sama
**Perubahan hanya pada:**
- Code organization & structure
- Dependency management
- File naming & folder structure
---
 
### 6.2 Color Palette
 
```
Primary: #2563EB (Blue)
Secondary: #10B981 (Green)
Danger: #EF4444 (Red)
Warning: #F59E0B (Amber)
Background: #FFFFFF
Surface: #F3F4F6
Text Primary: #111827
Text Secondary: #6B7280
Border: #E5E7EB
```
 
### 6.3 Typography
 
```
Heading 1 (H1): 32px, weight 700
Heading 2 (H2): 24px, weight 700
Heading 3 (H3): 20px, weight 600
Body: 16px, weight 400
Caption: 12px, weight 500
```
 
---
 
## 7. Implementation Plan
 
### Phase 1: Project Setup (Day 1)
| Step | Task | Estimated Time | File(s) |
|------|------|----------------|---------|
| 1 | Initialize Next.js project | 15 min | - |
| 2 | Install dependencies | 10 min | package.json |
| 3 | Setup Tailwind CSS | 15 min | tailwind.config.ts, postcss.config.mjs |
| 4 | Setup TypeScript config | 10 min | tsconfig.json |
| 5 | Setup Next.js config | 5 min | next.config.ts |
| 6 | Create folder structure | 10 min | - |
| **Total** | | **1 hour** | |
 
### Phase 2: Layout & Components (Day 1-2)
| Step | Task | Estimated Time | File(s) |
|------|------|----------------|---------|
| 7 | Setup globals.css & animations | 30 min | app/globals.css |
| 8 | Create root layout | 20 min | app/layout.tsx |
| 9 | Build DashboardLayout component | 30 min | components/DashboardLayout.tsx |
| 10 | Build Sidebar component | 30 min | components/Sidebar.tsx |
| 11 | Build Navbar component | 30 min | components/Navbar.tsx |
| 12 | Build PageHeader component | 20 min | components/PageHeader.tsx |
| 13 | Build Card component (simplified) | 20 min | components/Card.tsx |
| 14 | Build Button component | 20 min | components/Button.tsx |
| 15 | Build Badge component | 15 min | components/Badge.tsx |
| 16 | Build Input component | 20 min | components/Input.tsx |
| 17 | Build Modal component | 30 min | components/Modal.tsx |
| 18 | Build StatCard component | 20 min | components/StatCard.tsx |
| 19 | Build EmptyState component | 15 min | components/EmptyState.tsx |
| 20 | Build Skeleton component | 15 min | components/Skeleton.tsx |
| 21 | Create utils helper | 20 min | lib/utils.ts |
| **Total** | | **5-6 hours** | |
 
### Phase 3: Pages (Day 2-3)
| Step | Task | Estimated Time | File(s) |
|------|------|----------------|---------|
| 22 | Create root page (redirect) | 5 min | app/page.tsx |
| 23 | Build dashboard page | 30 min | app/dashboard/page.tsx |
| 24 | Build hero page | 20 min | app/hero/page.tsx |
| 25 | Build about page | 20 min | app/about/page.tsx |
| 26 | Build alumni page | 20 min | app/alumni/page.tsx |
| 27 | Build program page | 20 min | app/program/page.tsx |
| 28 | Build pkl page | 20 min | app/pkl/page.tsx |
| 29 | Build galeri page | 20 min | app/galeri/page.tsx |
| 30 | Build testimoni page | 20 min | app/testimoni/page.tsx |
| 31 | Build berita page (with CKEditor) | 30 min | app/berita/page.tsx |
| 32 | Build partner page | 20 min | app/partner/page.tsx |
| 33 | Build pendaftaran page | 20 min | app/pendaftaran/page.tsx |
| 34 | Build kontak page | 20 min | app/kontak/page.tsx |
| 35 | Build faq page | 20 min | app/faq/page.tsx |
| 36 | Build settings page | 30 min | app/settings/page.tsx |
| 37 | Build users page | 30 min | app/users/page.tsx |
| **Total** | | **6 hours** | |
 
### Phase 4: Polish & Testing (Day 3-4)
| Step | Task | Estimated Time |
|------|------|-----------------|
| 38 | Responsive design check | 1 hour |
| 39 | Animation polish | 1 hour |
| 40 | Cross-browser testing | 1 hour |
| 41 | Performance optimization | 1 hour |
| 42 | Bug fixes & refinement | 1 hour |
| **Total** | | **5 hours** |
 
**Overall Timeline: 4 Days (± 16-18 hours)**
 
---
 
## 8. Success Criteria
 
### 8.1 Technical Metrics
- ✅ Project file count: < 50 files (sebelumnya ±100 files)
- ✅ Dependency count: < 10 packages (sebelumnya ±20 packages)
- ✅ No unused imports or dead code
- ✅ All pages are responsive & mobile-friendly
- ✅ Bundle size < 200KB (gzipped)
- ✅ Lighthouse score > 90
### 8.2 Code Quality
- ✅ TypeScript strict mode enabled
- ✅ Zero ESLint errors
- ✅ Consistent code formatting (Prettier)
- ✅ Clear component naming & structure
- ✅ Well-documented components
### 8.3 Functional Metrics
- ✅ All 15 pages render correctly
- ✅ All components work as expected
- ✅ Sidebar navigation functional
- ✅ CKEditor integration working
- ✅ Mock data properly displayed
- ✅ No console errors
### 8.4 User Experience
- ✅ UI visually identical to cms-panel
- ✅ Fast page load times
- ✅ Smooth animations
- ✅ Intuitive navigation
- ✅ Clear visual hierarchy
---
 
## 9. Testing Strategy
 
### 9.1 Testing Checklist
 
#### Functionality Testing
- [ ] Root page redirects to dashboard
- [ ] All navigation links work correctly
- [ ] All form inputs are functional
- [ ] CKEditor integration works
- [ ] Modal open/close works
#### Visual Testing
- [ ] Layout is responsive (mobile, tablet, desktop)
- [ ] Colors match design system
- [ ] Typography is correct
- [ ] Spacing is consistent
- [ ] Icons render properly
#### Performance Testing
- [ ] Page load time < 3 seconds
- [ ] No console errors or warnings
- [ ] Images optimized
- [ ] CSS is minified
---
 
## 10. Deployment & Release
 
### 10.1 Pre-deployment Checklist
- [ ] All tests pass
- [ ] No console errors
- [ ] Lighthouse score > 90
- [ ] SEO meta tags configured
- [ ] Environment variables setup
- [ ] Build size acceptable
### 10.2 Deployment Options
1. **Vercel** (Recommended)
   - Zero-config deployment
   - Automatic deployments from git
   - Edge functions support
2. **GitHub Pages**
   - Free static hosting
   - Good for static sites
3. **Self-hosted**
   - Full control
   - Custom configuration
---
 
## 11. Documentation & Knowledge Transfer
 
### 11.1 Documentation to Create
- [ ] README.md - Project overview & setup
- [ ] ARCHITECTURE.md - Detailed architecture guide
- [ ] COMPONENTS.md - Component documentation
- [ ] STYLES.md - Styling guidelines
- [ ] API.md - API documentation (future)
### 11.2 Code Comments
- [ ] Component prop descriptions
- [ ] Complex logic explanations
- [ ] TODO comments for future improvements
---
 
## 12. Risk Assessment & Mitigation
 
| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|-----------|
| Performance issues | High | Low | Optimize images, lazy load, code splitting |
| Browser compatibility | Medium | Low | Test on Chrome, Firefox, Safari, Edge |
| Type errors | Medium | Low | Strict TypeScript, ESLint |
| CKEditor integration issues | Medium | Medium | Reference official docs, test thoroughly |
| Responsive design issues | Medium | Low | Mobile-first approach, device testing |
 
---
 
## 13. Future Enhancements (v2.0 & Beyond)
 
### Phase 2 (After MVP)
- [ ] Backend API integration
- [ ] Authentication system
- [ ] File upload functionality
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Advanced filtering & search
- [ ] Export to PDF/Excel
- [ ] Role-based access control (RBAC)
- [ ] Audit logging
### Phase 3 (Long-term)
- [ ] Real-time collaboration
- [ ] Multi-language support (i18n)
- [ ] Dark mode support
- [ ] Advanced analytics dashboard
- [ ] API versioning
- [ ] GraphQL integration
---
 
## 14. Success Definition
 
Project cms-panel-2 dianggap **sukses** jika:
 
1. ✅ **Struktur:** Flat structure dengan < 50 files
2. ✅ **Dependency:** Minimal packages (< 10)
3. ✅ **Quality:** No dead code, clean imports
4. ✅ **Features:** Semua 15 pages berfungsi
5. ✅ **Performance:** Bundle < 200KB, Lighthouse > 90
6. ✅ **Design:** UI identik dengan cms-panel asli
7. ✅ **Maintainability:** Developer dapat dengan mudah mengerti & modify kode
8. ✅ **Documentation:** Kode well-documented & easy to understand
---
 
## Appendix: Command Reference
 
### Setup Project
```bash
# Create Next.js project
npx create-next-app@latest cms-panel-2 --typescript --tailwind
 
# Navigate to project
cd cms-panel-2
 
# Install additional dependencies
npm install lucide-react framer-motion @ckeditor/ckeditor5-build-classic @ckeditor/ckeditor5-react
 
# Start development server
npm run dev
```
 
### Development Commands
```bash
# Run development server
npm run dev
 
# Build for production
npm run build
 
# Run production build locally
npm start
 
# Run linter
npm run lint
 
# Type check
npx tsc --noEmit
```
 
---
 
**Document End**
 
---
 
## Sign-off
 
| Role | Name | Date | Signature |
|------|------|------|-----------|
| Project Lead | - | - | - |
| Tech Lead | - | - | - |
| Stakeholder | - | - | - |
 
---
 
*Last Updated: May 28, 2026*  
*Version: 1.0*  
*Status: Ready for Implementation*