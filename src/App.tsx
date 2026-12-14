/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { COLLECTIONS, HOME_THEME } from './data/collections';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { ChristianPage } from './pages/ChristianPage';
import { CarsPage } from './pages/CarsPage';
import { AbstractPage } from './pages/AbstractPage';
import { ZenPage } from './pages/ZenPage';
import { LionsPage } from './pages/LionsPage';
import { PersonalizedPage } from './pages/PersonalizedPage';
import { MusicPage } from './pages/MusicPage';
import { PopArtPage } from './pages/PopArtPage';
import { KitchenPage } from './pages/KitchenPage';
import { FlowersPage } from './pages/FlowersPage';
import { SantaCeiaPage } from './pages/SantaCeiaPage';
import { AdminPage } from './pages/AdminPage';
import { ChatWidget } from './components/ChatWidget';
import { OrderProvider } from './context/OrderContext';
import { AdminProvider } from './context/AdminContext';
import { AdminQuickBar } from './components/AdminQuickBar';
import { OrderDrawer } from './components/OrderDrawer';

function ScrollToTopAndMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (pathname === '/quadros-cristaos') {
      document.title = 'Quadros Cristãos — Casa dos Quadros';
      return;
    }
    if (pathname === '/santa-ceia') {
      document.title = 'Santa Ceia — Casa dos Quadros';
      return;
    }
    if (pathname === '/quadros-de-carros') {
      document.title = 'Quadros de Carros — Casa dos Quadros';
      return;
    }
    if (pathname === '/quadros-abstratos') {
      document.title = 'Quadros Abstratos — Casa dos Quadros';
      return;
    }
    if (pathname === '/quadros-zen') {
      document.title = 'Quadros Zen — Casa dos Quadros';
      return;
    }
    if (pathname === '/familia-de-leoes') {
      document.title = 'Família de Leões — Casa dos Quadros';
      return;
    }
    if (pathname === '/quadros-personalizados') {
      document.title = 'Quadros Personalizados — Casa dos Quadros';
      return;
    }
    if (pathname === '/quadros-de-musica') {
      document.title = 'Quadros de Música — Casa dos Quadros';
      return;
    }
    if (pathname === '/quadros-pop-art') {
      document.title = 'Quadros Pop Art — Casa dos Quadros';
      return;
    }
    if (pathname === '/quadros-de-cozinha') {
      document.title = 'Quadros de Cozinha — Casa dos Quadros';
      return;
    }
    if (pathname === '/quadros-de-flores') {
      document.title = 'Natureza & Flores — Casa dos Quadros';
      return;
    }
    if (pathname === '/admin') {
      document.title = 'Painel Administrativo — Casa dos Quadros';
      return;
    }
    const matched = COLLECTIONS.find((c) => c.path === pathname);
    document.title = matched
      ? `${matched.title} — Casa dos Quadros`
      : 'Casa dos Quadros — Quadros Decorativos em Alta Definição';
  }, [pathname]);

  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const feTheme = COLLECTIONS.find((c) => c.slug === 'fe')?.theme ?? HOME_THEME;
  const motoresTheme = COLLECTIONS.find((c) => c.slug === 'motores')?.theme ?? HOME_THEME;
  const zenTheme = COLLECTIONS.find((c) => c.slug === 'zen')?.theme ?? HOME_THEME;
  const personalizedTheme =
    COLLECTIONS.find((c) => c.slug === 'personalizados')?.theme ?? HOME_THEME;
  const popRockTheme =
    COLLECTIONS.find((c) => c.slug === 'poprock')?.theme ?? HOME_THEME;
  const casaTheme =
    COLLECTIONS.find((c) => c.slug === 'casa')?.theme ?? HOME_THEME;
  const activeCollection = COLLECTIONS.find((c) => c.path === pathname);
  const activeTheme =
    pathname === '/quadros-cristaos' || pathname === '/santa-ceia'
      ? feTheme
      : pathname === '/quadros-de-carros'
      ? motoresTheme
      : pathname === '/quadros-abstratos'
      ? HOME_THEME
      : pathname === '/quadros-zen'
      ? zenTheme
      : pathname === '/familia-de-leoes'
      ? feTheme
      : pathname === '/quadros-personalizados'
      ? personalizedTheme
      : pathname === '/quadros-de-musica' || pathname === '/quadros-pop-art'
      ? popRockTheme
      : pathname === '/quadros-de-cozinha' || pathname === '/quadros-de-flores'
      ? casaTheme
      : activeCollection
      ? activeCollection.theme
      : HOME_THEME;

  const contextName =
    pathname === '/quadros-cristaos'
      ? 'Categoria Quadros Cristãos · Casa dos Quadros'
      : pathname === '/santa-ceia'
      ? 'Categoria Santa Ceia · Casa dos Quadros'
      : pathname === '/quadros-de-carros'
      ? 'Categoria Quadros de Carros · Casa dos Quadros'
      : pathname === '/quadros-abstratos'
      ? 'Categoria Quadros Abstratos · Casa dos Quadros'
      : pathname === '/quadros-zen'
      ? 'Categoria Quadros Zen · Casa dos Quadros'
      : pathname === '/familia-de-leoes'
      ? 'Categoria Família de Leões · Casa dos Quadros'
      : pathname === '/quadros-personalizados'
      ? 'Categoria Quadros Personalizados · Casa dos Quadros'
      : pathname === '/quadros-de-musica'
      ? 'Categoria Quadros de Música · Casa dos Quadros'
      : pathname === '/quadros-pop-art'
      ? 'Categoria Quadros Pop Art · Casa dos Quadros'
      : pathname === '/quadros-de-cozinha'
      ? 'Categoria Quadros de Cozinha · Casa dos Quadros'
      : pathname === '/quadros-de-flores'
      ? 'Categoria Natureza & Flores · Casa dos Quadros'
      : activeCollection
      ? activeCollection.title
      : 'Página Inicial · Casa dos Quadros';

  return (
    <>
      <ScrollToTopAndMeta />
      <AdminQuickBar theme={activeTheme} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/quadros-cristaos" element={<ChristianPage />} />
        <Route path="/santa-ceia" element={<SantaCeiaPage />} />
        <Route path="/quadros-de-carros" element={<CarsPage />} />
        <Route path="/quadros-abstratos" element={<AbstractPage />} />
        <Route path="/quadros-zen" element={<ZenPage />} />
        <Route path="/familia-de-leoes" element={<LionsPage />} />
        <Route path="/quadros-personalizados" element={<PersonalizedPage />} />
        <Route path="/quadros-de-musica" element={<MusicPage />} />
        <Route path="/quadros-pop-art" element={<PopArtPage />} />
        <Route path="/quadros-de-cozinha" element={<KitchenPage />} />
        <Route path="/quadros-de-flores" element={<FlowersPage />} />
        <Route path="/admin" element={<AdminPage />} />
        {COLLECTIONS.map((col) => (
          <Route
            key={col.slug}
            path={col.path}
            element={<CollectionPage collection={col} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <OrderDrawer theme={activeTheme} />
      <ChatWidget theme={activeTheme} contextName={contextName} />
    </>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <OrderProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </OrderProvider>
    </AdminProvider>
  );
}
