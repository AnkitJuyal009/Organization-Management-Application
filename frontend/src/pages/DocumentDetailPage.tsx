import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  Pencil,
  Archive,
  RotateCcw,
} from 'lucide-react';
import { useOMS } from '../context/OMSContext';
import { StatusBadge } from '../components/ui/StatusBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { Modal } from '../components/ui/Modal';
import type { DocumentType } from '../types/oms';

export const DocumentDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    documents,
    organizations,
    employees,
    updateDocument,
    toggleDocumentStatus,
    showToast,
  } = useOMS();

  const doc = documents.find((d) => d.id === id);

  const [editOpen, setEditOpen] = useState(false);
  const [name, setName] = useState(doc?.name ?? '');
  const [docType, setDocType] = useState<DocumentType>(doc?.type ?? 'PDF');
  const [orgId, setOrgId] = useState(doc?.orgId ?? '');
  const [description, setDescription] = useState(doc?.description ?? '');

  if (!doc) {
    return (
      <EmptyState
        title="Document not found"
        description="The document you are looking for does not exist."
        action={
          <Link
            to="/documents"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Back to Documents
          </Link>
        }
      />
    );
  }

  const org = organizations.find((o) => o.id === doc.orgId);
  const author = employees.find((e) => e.id === doc.authorId);

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !orgId) return;
    updateDocument(doc.id, { name, type: docType, orgId, description });
    setEditOpen(false);
  };

  return (
    <div>
      <Link
        to="/documents"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Documents
      </Link>

      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900">{doc.name}</h1>
            <StatusBadge status={doc.status} />
          </div>
          <p className="mt-1 font-mono text-xs text-slate-500">
            {doc.id} • {doc.type}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              showToast(`Mock download started for "${doc.name}".`, 'info')
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
          <button
            type="button"
            onClick={() => {
              setName(doc.name);
              setDocType(doc.type);
              setOrgId(doc.orgId);
              setDescription(doc.description ?? '');
              setEditOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Pencil className="h-4 w-4" />
            Edit Metadata
          </button>
          <button
            type="button"
            onClick={() => toggleDocumentStatus(doc.id)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {doc.status === 'Active' ? (
              <>
                <Archive className="h-4 w-4" />
                Archive
              </>
            ) : (
              <>
                <RotateCcw className="h-4 w-4" />
                Restore
              </>
            )}
          </button>
        </div>
      </div>

      {/* Metadata */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs md:col-span-2">
          <h2 className="text-base font-semibold text-slate-900">
            Description
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {doc.description || 'No description provided.'}
          </p>
        </div>

        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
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
              Author
            </p>
            <p className="mt-1 text-sm font-semibold">
              {author ? (
                <Link
                  to={`/employees/${author.id}`}
                  className="text-indigo-600 hover:underline"
                >
                  {author.name}
                </Link>
              ) : (
                '—'
              )}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-slate-400">
              Created Date
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {doc.createdAt}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-slate-400">
              Updated Date
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {doc.updatedAt}
            </p>
          </div>
        </div>
      </div>

      <Modal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Document Metadata"
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Document Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
    </div>
  );
};
