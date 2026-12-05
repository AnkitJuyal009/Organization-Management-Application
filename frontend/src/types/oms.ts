export type EntityStatus = 'Active' | 'Inactive';

export type DocumentType = 'PDF' | 'DOCX' | 'XLSX' | 'TXT';

export interface Organization {
  id: string;
  name: string;
  description: string;
  status: EntityStatus;
  createdAt: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  orgId: string;
  status: EntityStatus;
  joinedAt: string;
}

export interface DocumentRecord {
  id: string;
  name: string;
  type: DocumentType;
  description?: string;
  orgId: string;
  authorId: string;
  status: EntityStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityEvent {
  id: string;
  actor: string;
  action: string;
  item: string;
  timestamp: string;
  targetPath?: string;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
}
