import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/layout/Sidebar';
import TopNavbar from '@/components/layout/TopNavbar';
import CyberBackground from '@/components/ui/CyberBackground';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 1023px)');

  const sidebarCollapsed = isMobile ? false : collapsed;
  const sidebarWidth = sidebarCollapsed ? 72 : 260;

  return (
    <div className="min-h-screen bg-dark relative">
      <CyberBackground />
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setCollapsed(!collapsed)}
      />
      <div
        className="transition-all duration-300 min-h-screen"
        style={{ marginLeft: isMobile ? 0 : sidebarWidth }}
      >
        <TopNavbar onMenuClick={() => setMobileOpen(!mobileOpen)} />
        <main className="p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
