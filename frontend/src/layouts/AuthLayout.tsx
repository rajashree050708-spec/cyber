import { Outlet } from 'react-router-dom';
import CyberBackground from '@/components/ui/CyberBackground';

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center relative p-4">
      <CyberBackground />
      <div className="absolute inset-0 cyber-grid opacity-30" />
      <Outlet />
    </div>
  );
}
