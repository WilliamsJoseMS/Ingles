/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LanguageSelector from './components/LanguageSelector';
import Layout from './components/Layout';
import Home from './pages/Home';
import Blog from './pages/Blog';
import Resources from './pages/Resources';
import Videos from './pages/Videos';
import Schedule from './pages/Schedule';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PlaceholderPage from './components/PlaceholderPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layer 1: Language Selector */}
        <Route path="/" element={<LanguageSelector />} />

        {/* Layer 2: English Routes */}
        <Route path="/en" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<PlaceholderPage title="About Me" />} />
          <Route path="blog" element={<Blog />} />
          <Route path="resources" element={<Resources />} />
          <Route path="videos" element={<Videos />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="login" element={<Login />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Route>

        {/* Layer 2: Spanish Routes */}
        <Route path="/es" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<PlaceholderPage title="Sobre Mí" />} />
          <Route path="blog" element={<Blog />} />
          <Route path="resources" element={<Resources />} />
          <Route path="videos" element={<Videos />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="login" element={<Login />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
