import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useOMS } from '../context/OMSContext';
import { PageHeader } from '../components/ui/PageHeader';

export const SettingsPage: React.FC = () => {
  const { demoUser } = useOMS();

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Demo profile and system configuration."
      />

      <div className="max-w-2xl space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-base font-semibold text-slate-900">
            Demo Profile
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase text-slate-400">
                Name
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {demoUser.name}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-400">
                Email
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {demoUser.email}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-400">
                Role
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {demoUser.role}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-400">
                User ID
              </p>
              <p className="mt-1 font-mono text-sm text-slate-700">
                {demoUser.id}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-900">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
          <div>
            <p className="font-semibold">MVP Mode Notice</p>
            <p className="mt-1 text-indigo-800">
              Account management, role-based access control, and security
              settings will be implemented after backend authentication is
              integrated.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
