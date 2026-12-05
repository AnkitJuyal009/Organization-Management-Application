import React, { createContext, useContext, useState } from 'react';
import type {
  ActivityEvent,
  DemoUser,
  DocumentRecord,
  DocumentType,
  Employee,
  EntityStatus,
  Organization,
} from '../types/oms';
import {
  DEMO_USER,
  INITIAL_ACTIVITY,
  INITIAL_DOCUMENTS,
  INITIAL_EMPLOYEES,
  INITIAL_ORGANIZATIONS,
} from '../data/mockData';

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface OMSContextValue {
  demoUser: DemoUser;
  organizations: Organization[];
  employees: Employee[];
  documents: DocumentRecord[];
  activities: ActivityEvent[];
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  dismissToast: (id: string) => void;
  addOrganization: (data: { name: string; description: string }) => Organization;
  updateOrganization: (
    id: string,
    data: { name: string; description: string; status?: EntityStatus }
  ) => void;
  toggleOrganizationStatus: (id: string) => void;
  addEmployee: (data: {
    name: string;
    email: string;
    orgId: string;
    status: EntityStatus;
  }) => Employee;
  updateEmployee: (
    id: string,
    data: { name: string; email: string; orgId: string; status: EntityStatus }
  ) => void;
  toggleEmployeeStatus: (id: string) => void;
  addDocument: (data: {
    name: string;
    type: DocumentType;
    orgId: string;
    description?: string;
  }) => DocumentRecord;
  updateDocument: (
    id: string,
    data: {
      name: string;
      type: DocumentType;
      orgId: string;
      description?: string;
      status?: EntityStatus;
    }
  ) => void;
  toggleDocumentStatus: (id: string) => void;
}

const OMSContext = createContext<OMSContextValue | undefined>(undefined);

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function nowTimestamp(): string {
  const now = new Date();
  return `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
}

export const OMSProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [organizations, setOrganizations] = useState<Organization[]>(
    INITIAL_ORGANIZATIONS
  );
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [documents, setDocuments] =
    useState<DocumentRecord[]>(INITIAL_DOCUMENTS);
  const [activities, setActivities] =
    useState<ActivityEvent[]>(INITIAL_ACTIVITY);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (
    message: string,
    type: 'success' | 'info' | 'warning' = 'success'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const logActivity = (action: string, item: string, targetPath?: string) => {
    const event: ActivityEvent = {
      id: `ACT-${Date.now()}`,
      actor: DEMO_USER.name,
      action,
      item,
      timestamp: nowTimestamp(),
      targetPath,
    };
    setActivities((prev) => [event, ...prev]);
  };

  const addOrganization = (data: { name: string; description: string }) => {
    const nextNum = 1001 + organizations.length;
    const newOrg: Organization = {
      id: `ORG-${nextNum}`,
      name: data.name.trim(),
      description: data.description.trim(),
      status: 'Active',
      createdAt: todayISO(),
    };
    setOrganizations((prev) => [newOrg, ...prev]);
    logActivity('added organization', newOrg.name, `/organizations/${newOrg.id}`);
    showToast(`Organization "${newOrg.name}" created.`);
    return newOrg;
  };

  const updateOrganization = (
    id: string,
    data: { name: string; description: string; status?: EntityStatus }
  ) => {
    setOrganizations((prev) =>
      prev.map((org) =>
        org.id === id
          ? {
              ...org,
              name: data.name.trim(),
              description: data.description.trim(),
              status: data.status ?? org.status,
            }
          : org
      )
    );
    logActivity('updated organization', data.name.trim(), `/organizations/${id}`);
    showToast(`Organization "${data.name.trim()}" updated.`);
  };

  const toggleOrganizationStatus = (id: string) => {
    const target = organizations.find((o) => o.id === id);
    if (!target) return;
    const nextStatus: EntityStatus =
      target.status === 'Active' ? 'Inactive' : 'Active';
    setOrganizations((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: nextStatus } : o))
    );
    logActivity(
      nextStatus === 'Inactive' ? 'archived organization' : 'restored organization',
      target.name,
      `/organizations/${id}`
    );
    showToast(
      `Organization "${target.name}" marked as ${nextStatus}.`,
      nextStatus === 'Inactive' ? 'warning' : 'success'
    );
  };

  const addEmployee = (data: {
    name: string;
    email: string;
    orgId: string;
    status: EntityStatus;
  }) => {
    const nextNum = 2001 + employees.length;
    const newEmp: Employee = {
      id: `EMP-${nextNum}`,
      name: data.name.trim(),
      email: data.email.trim(),
      orgId: data.orgId,
      status: data.status,
      joinedAt: todayISO(),
    };
    setEmployees((prev) => [newEmp, ...prev]);
    logActivity('added employee', newEmp.name, `/employees/${newEmp.id}`);
    showToast(`Employee "${newEmp.name}" added.`);
    return newEmp;
  };

  const updateEmployee = (
    id: string,
    data: { name: string; email: string; orgId: string; status: EntityStatus }
  ) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id
          ? {
              ...emp,
              name: data.name.trim(),
              email: data.email.trim(),
              orgId: data.orgId,
              status: data.status,
            }
          : emp
      )
    );
    logActivity('updated employee', data.name.trim(), `/employees/${id}`);
    showToast(`Employee "${data.name.trim()}" updated.`);
  };

  const toggleEmployeeStatus = (id: string) => {
    const target = employees.find((e) => e.id === id);
    if (!target) return;
    const nextStatus: EntityStatus =
      target.status === 'Active' ? 'Inactive' : 'Active';
    setEmployees((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: nextStatus } : e))
    );
    logActivity(
      nextStatus === 'Inactive' ? 'deactivated employee' : 'reactivated employee',
      target.name,
      `/employees/${id}`
    );
    showToast(
      `Employee "${target.name}" marked as ${nextStatus}.`,
      nextStatus === 'Inactive' ? 'warning' : 'success'
    );
  };

  const addDocument = (data: {
    name: string;
    type: DocumentType;
    orgId: string;
    description?: string;
  }) => {
    const nextNum = 3001 + documents.length;
    const today = todayISO();
    const newDoc: DocumentRecord = {
      id: `DOC-${nextNum}`,
      name: data.name.trim(),
      type: data.type,
      description: data.description?.trim() || '',
      orgId: data.orgId,
      authorId: DEMO_USER.id,
      status: 'Active',
      createdAt: today,
      updatedAt: today,
    };
    setDocuments((prev) => [newDoc, ...prev]);
    logActivity('uploaded document', newDoc.name, `/documents/${newDoc.id}`);
    showToast(`Document "${newDoc.name}" uploaded.`);
    return newDoc;
  };

  const updateDocument = (
    id: string,
    data: {
      name: string;
      type: DocumentType;
      orgId: string;
      description?: string;
      status?: EntityStatus;
    }
  ) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id
          ? {
              ...doc,
              name: data.name.trim(),
              type: data.type,
              orgId: data.orgId,
              description: data.description?.trim() ?? doc.description,
              status: data.status ?? doc.status,
              updatedAt: todayISO(),
            }
          : doc
      )
    );
    logActivity('updated document', data.name.trim(), `/documents/${id}`);
    showToast(`Document "${data.name.trim()}" updated.`);
  };

  const toggleDocumentStatus = (id: string) => {
    const target = documents.find((d) => d.id === id);
    if (!target) return;
    const nextStatus: EntityStatus =
      target.status === 'Active' ? 'Inactive' : 'Active';
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, status: nextStatus, updatedAt: todayISO() } : d
      )
    );
    logActivity(
      nextStatus === 'Inactive' ? 'archived document' : 'restored document',
      target.name,
      `/documents/${id}`
    );
    showToast(
      `Document "${target.name}" marked as ${nextStatus}.`,
      nextStatus === 'Inactive' ? 'warning' : 'success'
    );
  };

  return (
    <OMSContext.Provider
      value={{
        demoUser: DEMO_USER,
        organizations,
        employees,
        documents,
        activities,
        toasts,
        showToast,
        dismissToast,
        addOrganization,
        updateOrganization,
        toggleOrganizationStatus,
        addEmployee,
        updateEmployee,
        toggleEmployeeStatus,
        addDocument,
        updateDocument,
        toggleDocumentStatus,
      }}
    >
      {children}
    </OMSContext.Provider>
  );
};

export function useOMS(): OMSContextValue {
  const ctx = useContext(OMSContext);
  if (!ctx) {
    throw new Error('useOMS must be used within an OMSProvider');
  }
  return ctx;
}
