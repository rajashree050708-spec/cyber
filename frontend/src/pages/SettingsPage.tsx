// @ts-nocheck
import { useState } from 'react';
import { Bell, Shield, Globe, Save } from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';
import {  } from '@/components/ui/Card';
import {  } from '@/components/ui/Button';
import {  } from '@/components/ui/Input';

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <PageTransition>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-sm text-slate-400 mt-1">Configure your platform preferences</p>
        </div>

        <Card>
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-white">General</h3>
          </div>
          <div className="space-y-4">
            <Input label="Organization Name" defaultValue="Acme Corporation" />
            <Input label="Timezone" defaultValue="UTC-5 (Eastern)" />
            <Input label="Default Language" defaultValue="English (US)" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-white">Notifications</h3>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Email alerts for critical incidents', default: true },
              { label: 'Slack integration notifications', default: true },
              { label: 'Weekly summary reports', default: false },
              { label: 'Vulnerability patch reminders', default: true },
            ].map((item) => (
              <label key={item.label} className="flex items-center justify-between p-3 rounded-xl glass-light cursor-pointer">
                <span className="text-sm text-slate-300">{item.label}</span>
                <input type="checkbox" defaultChecked={item.default} className="rounded text-primary" />
              </label>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-white">Security</h3>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Require MFA for all users', default: true },
              { label: 'Session timeout (30 min)', default: true },
              { label: 'IP allowlist enforcement', default: false },
            ].map((item) => (
              <label key={item.label} className="flex items-center justify-between p-3 rounded-xl glass-light cursor-pointer">
                <span className="text-sm text-slate-300">{item.label}</span>
                <input type="checkbox" defaultChecked={item.default} className="rounded text-primary" />
              </label>
            ))}
          </div>
        </Card>

        <Button onClick={handleSave}>
          <Save className="w-4 h-4" />
          {saved ? 'Saved!' : 'Save Changes'}
        </Button>
      </div>
    </PageTransition>
  );
}
