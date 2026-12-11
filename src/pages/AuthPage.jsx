import React from 'react';
import { useNavigate } from 'react-router-dom';
import BrandPanel from '../components/BrandPanel';
import AuthCard from '../components/AuthCard';
import Footer from '../components/Footer';
import { useWorkspace } from '../context/WorkspaceContext';

export default function AuthPage() {
  const navigate = useNavigate();
  const { loginDemoUser } = useWorkspace();

  const handleAuthSuccess = ({ email, fullName, rememberMe }) => {
    loginDemoUser({ email, fullName, rememberMe });
    navigate('/dashboard', { replace: true });
  };

  return (
    <main className="nexora-shell">
      <BrandPanel />
      <section className="auth-panel" aria-label="Authentication">
        <div className="auth-ambient-glow" aria-hidden="true" />
        <div className="auth-panel-inner">
          <AuthCard onAuthSuccess={handleAuthSuccess} />
          <Footer />
        </div>
      </section>
    </main>
  );
}
