import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Pencil,
  Archive,
  RotateCcw,
  Plus,
  AlertTriangle,
} from 'lucide-react';
import { useOMS } from '../context/OMSContext';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';
import type { DocumentType, EntityStatus } from '../types/oms';

export const OrganizationDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    organizations,
    employees,
    documents,
    updateOrganization,
    toggleOrganizationStatus,
    addEmployee,
    addDocument,
  } = useOMS();

  const org = organizations.find((o) => o.id === id);
  const [activeTab, setActiveTab] = useState<'overview' | 'employees' | 'documents'>(
    'overview'
  );

  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState(org?.name ?? '');
  const [editDesc, setEditDesc] = useState(org?.description ?? '');

  const [empModalOpen, setEmpModalOpen] = useState(false);
  const [empName, setEmpName] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empStatus, setEmpStatus] = useState<EntityStatus>('Active');

  const [docModalOpen, setDocModalOpen] = useState(false);
  const [docName, setDocName] = useState('');
  const [docType, setDocType] = useState<DocumentType>('PDF');
  const [docDesc, setDocDesc] = useState('');

  if (!org) {
    return (
      <EmptyState
        title="Organization not found"
        description="The organization you are looking for does not exist."
        action={
          <Link
            to="/organizations"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Back to Organizations
          </Link>
        }
      />
    );
  }

  const orgEmployees = employees.filter((e) => e.orgId === org.id);
  const orgDocuments = documents.filter((d) => d.orgId === org.id);
  const isInactive = org.status === 'Inactive';

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    updateOrganization(org.id, { name: editName, description: editDesc });
    setEditOpen(false);
  };

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empName.trim() || !empEmail.trim()) return;
    addEmployee({
      name: empName,
      email: empEmail,
      orgId: org.id,
      status: empStatus,
    });
    setEmpName('');
    setEmpEmail('');
    setEmpModalOpen(false);
  };

  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;
    addDocument({
      name: docName,
      type: docType,
      orgId: org.id,
      description: docDesc,
    });
    setDocName('');
    setDocDesc('');
    setDocModalOpen(false);
  };

  return (
    <div>
      <Link
        to="/organizations"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Organizations
      </Link>

      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900">{org.name}</h1>
            <StatusBadge status={org.status} />
          </div>
          <p className="mt-1 font-mono text-xs text-slate-500">{org.id}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setEditName(org.name);
              setEditDesc(org.description);
              setEditOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Pencil className="h-4 w-4" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => toggleOrganizationStatus(org.id)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {isInactive ? (
              <>
                <RotateCcw className="h-4 w-4" />
                Restore
              </>
            ) : (
              <>
                <Archive className="h-4 w-4" />
                Archive
              </>
            )}
          </button>
        </div>
      </div>

      {/* Inactive Banner */}
      {isInactive && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
          <span>
            This organization is currently <strong>Inactive</strong>. Creating
            new employees or documents is disabled until it is restored.
          </span>
        </div>
      )}

      {/* Tabs */}
      <div className="mb-6 border-b border-slate-200">
        <nav className="flex gap-6">
          {(
            [
              { key: 'overview', label: 'Overview' },
              {
                key: 'employees',
                label: `Employees (${orgEmployees.length})`,
              },
              {
                key: 'documents',
                label: `Documents (${orgDocuments.length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`border-b-2 pb-3 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs md:col-span-2">
            <h2 className="text-base font-semibold text-slate-900">
              Description
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {org.description || 'No description provided.'}
            </p>
          </div>
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <div>
              <p className="text-xs font-medium uppercase text-slate-400">
                Created Date
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {org.createdAt}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-400">
                Total Employees
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {orgEmployees.length}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-400">
                Total Documents
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {orgDocuments.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'employees' && (
        <div className="rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">
              Organization Employees
            </h2>
            <button
              type="button"
              disabled={isInactive}
              onClick={() => setEmpModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              Add Employee
            </button>
          </div>
          {orgEmployees.length === 0 ? (
            <div className="p-6">
              <EmptyState
                title="No employees yet"
                description="Add an employee to this organization."
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Email</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {orgEmployees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3.5 font-medium text-indigo-600">
                        <Link to={`/employees/${emp.id}`} className="hover:underline">
                          {emp.name}
                        </Link>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">{emp.email}</td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={emp.status} />
                      </td>
                      <td className="px-5 py-3.5 text-slate-500">
                        {emp.joinedAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">
              Organization Documents
            </h2>
            <button
              type="button"
              disabled={isInactive}
              onClick={() => setDocModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              Add Document
            </button>
          </div>
          {orgDocuments.length === 0 ? (
            <div className="p-6">
              <EmptyState
                title="No documents yet"
                description="Upload a document for this organization."
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Type</th>
                    <th className="px-5 py-3">Author</th>
                    <th className="px-5 py-3">Created</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {orgDocuments.map((doc) => {
                    const author = employees.find((e) => e.id === doc.authorId);
                    return (
                      <tr key={doc.id} className="hover:bg-slate-50">
                        <td className="px-5 py-3.5 font-medium text-indigo-600">
                          <Link
                            to={`/documents/${doc.id}`}
                            className="hover:underline"
                          >
                            {doc.name}
                          </Link>
                        </td>
                        <td className="px-5 py-3.5 text-slate-600">{doc.type}</td>
                        <td className="px-5 py-3.5 text-slate-600">
                          {author ? author.name : 'Unknown'}
                        </td>
                        <td className="px-5 py-3.5 text-slate-500">
                          {doc.createdAt}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Edit Org Modal */}
      <Modal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Organization"
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Organization Name *
            </label>
            <input
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              rows={3}
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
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

      {/* Add Employee Modal (Preselected Org) */}
      <Modal
        isOpen={empModalOpen}
        onClose={() => setEmpModalOpen(false)}
        title={`Add Employee to ${org.name}`}
      >
        <form onSubmit={handleAddEmployee} className="space-y-4">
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
              onClick={() => setEmpModalOpen(false)}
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

      {/* Add Document Modal (Preselected Org) */}
      <Modal
        isOpen={docModalOpen}
        onClose={() => setDocModalOpen(false)}
        title={`Add Document to ${org.name}`}
      >
        <form onSubmit={handleAddDocument} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Document Name *
            </label>
            <input
              type="text"
              required
              value={docName}
              onChange={(e) => setDocName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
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
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setDocModalOpen(false)}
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
