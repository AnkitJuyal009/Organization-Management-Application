import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  Users,
  FileText,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { useOMS } from '../context/OMSContext';
import { PageHeader } from '../components/ui/PageHeader';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import type { DocumentType, EntityStatus } from '../types/oms';

export const DashboardPage: React.FC = () => {
  const {
    organizations,
    employees,
    documents,
    activities,
    addOrganization,
    addEmployee,
    addDocument,
  } = useOMS();
  const navigate = useNavigate();

  const [modalType, setModalType] = useState<'org' | 'emp' | 'doc' | null>(null);
  const [orgName, setOrgName] = useState('');
  const [orgDesc, setOrgDesc] = useState('');

  const [empName, setEmpName] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empOrgId, setEmpOrgId] = useState(organizations[0]?.id ?? '');
  const [empStatus, setEmpStatus] = useState<EntityStatus>('Active');

  const [docName, setDocName] = useState('');
  const [docType, setDocType] = useState<DocumentType>('PDF');
  const [docOrgId, setDocOrgId] = useState(organizations[0]?.id ?? '');
  const [docDesc, setDocDesc] = useState('');

  const activeOrgs = organizations.filter((o) => o.status === 'Active').length;
  const activeEmps = employees.filter((e) => e.status === 'Active').length;
  const activeDocs = documents.filter((d) => d.status === 'Active').length;

  const recentCount = activities.length;

  const summaryCards = [
    {
      label: 'Active Organizations',
      value: activeOrgs,
      icon: Building2,
      color: 'bg-indigo-50 text-indigo-600',
      to: '/organizations',
    },
    {
      label: 'Active Employees',
      value: activeEmps,
      icon: Users,
      color: 'bg-emerald-50 text-emerald-600',
      to: '/employees',
    },
    {
      label: 'Active Documents',
      value: activeDocs,
      icon: FileText,
      color: 'bg-amber-50 text-amber-600',
      to: '/documents',
    },
    {
      label: 'Recent Events',
      value: recentCount,
      icon: Clock,
      color: 'bg-sky-50 text-sky-600',
      to: '/organizations',
    },
  ];

  const handleOrgSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim()) return;
    addOrganization({ name: orgName, description: orgDesc });
    setOrgName('');
    setOrgDesc('');
    setModalType(null);
  };

  const handleEmpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empName.trim() || !empEmail.trim() || !empOrgId) return;
    addEmployee({
      name: empName,
      email: empEmail,
      orgId: empOrgId,
      status: empStatus,
    });
    setEmpName('');
    setEmpEmail('');
    setModalType(null);
  };

  const handleDocSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim() || !docOrgId) return;
    addDocument({
      name: docName,
      type: docType,
      orgId: docOrgId,
      description: docDesc,
    });
    setDocName('');
    setDocDesc('');
    setModalType(null);
  };

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="System overview, quick actions, and recent activity across organizations."
      />

      {/* Summary Cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => navigate(card.to)}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-indigo-300 hover:shadow-sm"
            >
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {card.label}
                </p>
                <p className="mt-1 text-3xl font-bold text-slate-900">
                  {card.value}
                </p>
              </div>
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}
              >
                <Icon className="h-6 w-6" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Organization Overview Table */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-xs lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">
              Organization Overview
            </h2>
            <Link
              to="/organizations"
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Employees</th>
                  <th className="px-5 py-3">Documents</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {organizations.slice(0, 5).map((org) => {
                  const empCount = employees.filter(
                    (e) => e.orgId === org.id
                  ).length;
                  const docCount = documents.filter(
                    (d) => d.orgId === org.id
                  ).length;
                  return (
                    <tr key={org.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3.5 font-medium text-slate-900">
                        {org.name}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">{empCount}</td>
                      <td className="px-5 py-3.5 text-slate-600">{docCount}</td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={org.status} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Link
                          to={`/organizations/${org.id}`}
                          className="font-medium text-indigo-600 hover:text-indigo-700"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity Panel */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">
              Recent Activity
            </h2>
          </div>
          <div className="divide-y divide-slate-100 px-5">
            {activities.slice(0, 5).map((act) => (
              <div key={act.id} className="py-3.5">
                <p className="text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">
                    {act.actor}
                  </span>{' '}
                  {act.action}{' '}
                  {act.targetPath ? (
                    <Link
                      to={act.targetPath}
                      className="font-medium text-indigo-600 hover:underline"
                    >
                      {act.item}
                    </Link>
                  ) : (
                    <span className="font-medium text-slate-900">
                      {act.item}
                    </span>
                  )}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{act.timestamp}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Action Modals */}
      <Modal
        isOpen={modalType === 'org'}
        onClose={() => setModalType(null)}
        title="Add Organization"
      >
        <form onSubmit={handleOrgSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Organization Name *
            </label>
            <input
              type="text"
              required
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              placeholder="e.g. Acme Corp"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              rows={3}
              value={orgDesc}
              onChange={(e) => setOrgDesc(e.target.value)}
              placeholder="Brief description..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalType(null)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Create
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={modalType === 'emp'}
        onClose={() => setModalType(null)}
        title="Add Employee"
      >
        <form onSubmit={handleEmpSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={empName}
              onChange={(e) => setEmpName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Email *
            </label>
            <input
              type="email"
              required
              value={empEmail}
              onChange={(e) => setEmpEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Organization *
            </label>
            <select
              required
              value={empOrgId}
              onChange={(e) => setEmpOrgId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            >
              {organizations.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Status
            </label>
            <select
              value={empStatus}
              onChange={(e) => setEmpStatus(e.target.value as EntityStatus)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalType(null)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Add Employee
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={modalType === 'doc'}
        onClose={() => setModalType(null)}
        title="Add / Upload Document"
      >
        <form onSubmit={handleDocSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Document Name *
            </label>
            <input
              type="text"
              required
              value={docName}
              onChange={(e) => setDocName(e.target.value)}
              placeholder="e.g. Q1_Report.pdf"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Organization *
              </label>
              <select
                required
                value={docOrgId}
                onChange={(e) => setDocOrgId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              >
                {organizations.map((org) => (
                  <option key={org.id} value={org.id}>
                    {org.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Type *
              </label>
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value as DocumentType)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              >
                <option value="PDF">PDF</option>
                <option value="DOCX">DOCX</option>
                <option value="XLSX">XLSX</option>
                <option value="TXT">TXT</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              rows={2}
              value={docDesc}
              onChange={(e) => setDocDesc(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs text-slate-500">
            File picker placeholder (mock mode — no file upload required)
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalType(null)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Upload
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
