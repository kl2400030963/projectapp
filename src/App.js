import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CityProvider } from './context/CityContext';

import Navbar            from './components/Navbar';
import Sidebar           from './components/Sidebar';
import LoginPage         from './pages/LoginPage';
import DashboardPage     from './pages/DashboardPage';
import ServicesPage      from './pages/ServicesPage';
import InfrastructurePage from './pages/InfrastructurePage';
import AmenitiesPage     from './pages/AmenitiesPage';
import IssuesPage        from './pages/IssuesPage';
import FeedbackPage      from './pages/FeedbackPage';

const AppShell = () => {
  const { user } = useAuth();
  const [page, setPage] = useState('dashboard');

  if (!user) return <LoginPage />;

  const pages = {
    dashboard:      <DashboardPage />,
    services:       <ServicesPage />,
    infrastructure: <InfrastructurePage />,
    amenities:      <AmenitiesPage />,
    issues:         <IssuesPage />,
    feedback:       <FeedbackPage />,
  };

  return (
    <CityProvider>
      <Navbar />
      <div style={{ display: 'flex' }}>
        <Sidebar active={page} onChange={setPage} />
        <main style={{ flex: 1, padding: 26, overflowY: 'auto', minHeight: 'calc(100vh - 60px)' }}>
          {pages[page] || <DashboardPage />}
        </main>
      </div>
    </CityProvider>
  );
};

const App = () => (
  <AuthProvider>
    <AppShell />
  </AuthProvider>
);

export default App;
