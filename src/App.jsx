<<<<<<< HEAD
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <HeroSection />
        {/* Additional homepage sections can be added here in future phases */}
      </main>
=======
import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import { NAV_ITEMS } from './data/navigation';
import { NEWS_POSTS } from './data/news';
import { SERVICE_PAGES } from './data/servicePages';

const PlaceholderPage = lazy(() => import('./pages/PlaceholderPage'));
const RouteShellPage = lazy(() => import('./pages/RouteShellPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const CareerPage = lazy(() => import('./pages/CareerPage'));
const ServicePage = lazy(() => import('./pages/ServicePage'));

function collectNonHomeRoutes(items) {
  const routes = [];
  for (const item of items) {
    if (item.to && item.to !== '/' && !item.isPlaceholder) {
      routes.push({ path: item.to, title: item.label });
    }
    if (item.children) {
      routes.push(...collectNonHomeRoutes(item.children));
    }
  }
  const seen = new Set();
  return routes.filter((r) => {
    if (seen.has(r.path)) return false;
    seen.add(r.path);
    return true;
  });
}

const KNOWN_ROUTES = collectNonHomeRoutes(NAV_ITEMS);

const SERVICE_CARD_ALIASES = [
  '/income-tax/',
  '/sale-tax-supplies/',
  '/sales-tax-service/',
  '/customs/',
  '/corporate-services/',
];

function RouteFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center py-16">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-brand-blue)] border-t-transparent" aria-label="Loading page" />
>>>>>>> 0979a89 (v3)
    </div>
  );
}

<<<<<<< HEAD
export default App;
=======
function getPageElement(route) {
  switch (route.path) {
    case '/about-business-consultants-in-karach/':
      return <AboutPage />;
    case '/contact-us/':
      return <ContactPage />;
    case '/blog/':
      return <BlogPage />;
    case '/career/':
      return <CareerPage />;
    default:
      if (SERVICE_PAGES[route.path]) {
        return <ServicePage />;
      }
      return <RouteShellPage title={route.title} />;
  }
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/placeholder/:slug" element={<PlaceholderPage />} />

            {KNOWN_ROUTES.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={getPageElement(route)}
              />
            ))}

            {SERVICE_CARD_ALIASES.map((aliasPath) => (
              <Route
                key={aliasPath}
                path={aliasPath}
                element={<ServicePage />}
              />
            ))}

            {NEWS_POSTS.map((post) => (
              <Route
                key={post.to}
                path={post.to}
                element={<BlogPostPage />}
              />
            ))}

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
>>>>>>> 0979a89 (v3)
