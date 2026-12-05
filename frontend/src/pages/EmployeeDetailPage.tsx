import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, UserX, UserCheck } from 'lucide-react';
import { useOMS } from '../context/OMSContext';
import { StatusBadge } from '../components/ui/StatusBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { Modal } from '../components/ui/Modal';
import type { EntityStatus } from '../types/oms';

export const EmployeeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    employees,
    organizations,
    documents,
    updateEmployee,
    toggleEmployeeStatus,
  } = useOMS();

  const emp = employees.find((e) => e.id === id);
  const [activeTab, setActiveTab] = useState<'profile' | 'documents'>('profile');

  const [editOpen, setEditOpen] = useState(false);
  const [name, setName] = useState(emp?.name ?? '');
  const [email, setEmail] = useState(emp?.email ?? '');
  const [orgId, setOrgId] = useState(emp?.orgId ?? '');
  const [status, setStatus] = useState<EntityStatus>(emp?.status ?? 'Active');

  if (!emp) {
    return (
      <EmptyState
        title="Employee not found"
        description="The employee record you are looking for does not exist."
        action={
          <Link
            to="/employees"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Back to Employees
          </Link>
        }
      />
    );
  }

  const org = organizations.find((o) => o.id === emp.orgId);
  const authoredDocs = documents.filter((d) => d.authorId === emp.id);

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !orgId) return;
    updateEmployee(emp.id, { name, email, orgId, status });
    setEditOpen(false);
  };

  return (
    <div>
      <Link
        to="/employees"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Employees
      </Link>

      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900">{emp.name}</h1>
            <StatusBadge status={emp.status} />
          </div>
          <p className="mt-1 text-sm text-slate-500">
            {emp.email} • <span className="font-mono text-xs">{emp.id}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setName(emp.name);
              setEmail(emp.email);
              setOrgId(emp.orgId);
              setStatus(emp.status);
              setEditOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Pencil className="h-4 w-4" />
            Edit Employee
          </button>
          <button
            type="button"
            onClick={() => toggleEmployeeStatus(emp.id)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {emp.status === 'Active' ? (
              <>
                <UserX className="h-4 w-4" />
                Deactivate
              </>
            ) : (
              <>
                <UserCheck className="h-4 w-4" />
                Reactivate
              </>
            )}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-slate-200">
        <nav className="flex gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`border-b-2 pb-3 text-sm font-medium ${
              activeTab === 'profile'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Profile
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('documents')}
            className={`border-b-2 pb-3 text-sm font-medium ${
              activeTab === 'documents'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Documents Created ({authoredDocs.length})
          </button>
        </nav>
      </div>

      {activeTab === 'profile' ? (
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase text-slate-400">
              Full Name
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {emp.name}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-slate-400">
              Email
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {emp.email}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-slate-400">
              Organization
            </p>
            <p className="mt-1 text-sm font-semibold">
              {org ? (
                <Link
                  to={`/organizations/${org.id}`}
                  className="text-indigo-600 hover:underline"
                >
                  {org.name}
                </Link>
              ) : (
                '—'
              )}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-slate-400">
              Joined Date
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {emp.joinedAt}
            </p>
          </div>
        </div>
      ) : authoredDocs.length === 0 ? (
        <EmptyState
          title="No documents authored"
          description="This employee has not authored any documents yet."
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3">Organization</th>
                  <th className="px-5 py-3">Created</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {authoredDocs.map((doc) => {
                  const docOrg = organizations.find((o) => o.id === doc.orgId);
                  return (
                    <tr key={doc.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3.5 font-medium text-slate-900">
                        {doc.name}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">{doc.type}</td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {docOrg?.name ?? '—'}
                      </td>
                      <td className="px-5 py-3.5 text-slate-500">
                        {doc.createdAt}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={doc.status} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Link
                          to={`/documents/${doc.id}`}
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
      )}

      <Modal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Employee"
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Organization *
            </label>
            <select
              required
              value={orgId}
              onChange={(e) => setOrgId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            >
              {organizations.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as EntityStatus)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
