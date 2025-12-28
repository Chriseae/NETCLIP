
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Watch from './pages/Watch';
import Upgrade from './pages/Upgrade';
import CreatorDashboard from './pages/CreatorDashboard';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={
          <Layout>
            <Landing />
          </Layout>
        } />

        <Route path="/upgrade" element={<Upgrade />} />

        <Route path="/watch/:id" element={
          <Layout>
            <Watch />
          </Layout>
        } />

        <Route path="/creator" element={
          <Layout>
            <CreatorDashboard />
          </Layout>
        } />

        <Route path="/trending" element={
          <Layout>
             <Landing />
          </Layout>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
