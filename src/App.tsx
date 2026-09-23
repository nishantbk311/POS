import React, { useState } from 'react';
import { LoginView } from './components/auth/LoginView';
import { PosPage } from './pages/PosPage';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedModule, setSelectedModule] = useState('Beauty Salon');

  const handleLogin = (moduleName: string = 'Beauty Salon') => {
    setSelectedModule(moduleName);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#f0f4f9] text-[#1e293b]">
      {!isAuthenticated ? (
        <div className="h-full overflow-y-auto">
          <LoginView onLogin={handleLogin} />
        </div>
      ) : (
        <PosPage currentModule={selectedModule} onLogout={handleLogout} />
      )}
    </div>
  );
}
