import { useEffect, useState } from 'react';
import { ContinuousLineLoader } from '@/components/layout/ContinuousLineLoader';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { HalftoneMenu } from '@/components/layout/HalftoneMenu';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { RouterProvider, useRouter } from '@/context/RouterContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { SERVICES, type ServiceSlug } from '@/data/siteConfig';
import { AboutPage } from '@/pages/AboutPage';
import { CaseStudyDetailPage } from '@/pages/CaseStudyDetailPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { ServiceDetailPage } from '@/pages/ServiceDetailPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { WorkPage } from '@/pages/WorkPage';
import { initSmoothScroll } from '@/utils/smoothScroll';

function AppShell() {
  const { path } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    return initSmoothScroll();
  }, []);

  const renderPage = () => {
    if (path === '/' || path === '') {
      return <HomePage />;
    }
    if (path === '/services') {
      return <ServicesPage />;
    }
    if (path.startsWith('/services/')) {
      const slug = path.replace('/services/', '').split('/')[0] as ServiceSlug;
      const valid = SERVICES.some((s) => s.slug === slug);
      return valid ? <ServiceDetailPage slug={slug} /> : <ServicesPage />;
    }
    if (path === '/work') {
      return <WorkPage />;
    }
    if (path.startsWith('/work/')) {
      const slug = path.replace('/work/', '').split('/')[0];
      return <CaseStudyDetailPage slug={slug} />;
    }
    if (path === '/about') {
      return <AboutPage />;
    }
    if (path === '/contact') {
      return <ContactPage />;
    }
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-primary">
      <ContinuousLineLoader />
      <CustomCursor />
      <SiteHeader
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
      />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <SiteFooter />
      <HalftoneMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        currentPath={path}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </ThemeProvider>
  );
}
