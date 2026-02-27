export type UserRole = 'admin' | 'manager' | 'lawyer' | 'intern' | 'financial' | 'receptionist';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  oabNumber?: string;
  active: boolean;
  createdAt: string;
}

export interface Client {
  id: string;
  name: string;
  cpf: string;
  rg?: string;
  birthDate?: string;
  maritalStatus?: string;
  phone: string;
  whatsapp?: string;
  email: string;
  address: Address;
  profession?: string;
  income?: number;
  leadSource?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

export type LeadStatus = 'new' | 'contacted' | 'scheduled' | 'attended' | 'proposal_sent' | 'closed' | 'lost';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  source: string;
  status: LeadStatus;
  assignedTo?: string;
  notes?: string;
  lossReason?: string;
  scheduledDate?: string;
  createdAt: string;
  updatedAt: string;
}

export type CaseStatus = 'triage' | 'documentation' | 'elaboration' | 'review' | 'filed' | 'in_progress' | 'awaiting_client' | 'awaiting_court' | 'closed' | 'archived';

export type CaseArea = 'family' | 'labor' | 'social_security' | 'civil' | 'criminal' | 'tax' | 'consumer' | 'real_estate' | 'corporate' | 'other';

export interface Case {
  id: string;
  clientId: string;
  clientName: string;
  area: CaseArea;
  serviceType: string;
  title: string;
  description: string;
  opposingParty?: string;
  opposingPartyContact?: string;
  status: CaseStatus;
  processNumber?: string;
  court?: string;
  jurisdiction?: string;
  lawyerId: string;
  lawyerName: string;
  assistantId?: string;
  assistantName?: string;
  tags: string[];
  startDate: string;
  filingDate?: string;
  hearingDate?: string;
  closingDate?: string;
  createdAt: string;
  updatedAt: string;
}

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface Task {
  id: string;
  title: string;
  description?: string;
  caseId?: string;
  caseName?: string;
  clientId?: string;
  clientName?: string;
  assignedToId: string;
  assignedToName: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  completedAt?: string;
  comments: Comment[];
  attachments: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: string;
}

export type DeadlineType = 'procedural' | 'internal' | 'hearing';

export interface Deadline {
  id: string;
  title: string;
  type: DeadlineType;
  caseId: string;
  caseName: string;
  date: string;
  time?: string;
  location?: string;
  link?: string;
  responsibleId: string;
  responsibleName: string;
  priority: TaskPriority;
  completed: boolean;
  notes?: string;
  attachments: string[];
  createdAt: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  category: 'procuration' | 'contract' | 'petition' | 'decision' | 'receipt' | 'proof' | 'other';
  caseId?: string;
  caseName?: string;
  clientId?: string;
  clientName?: string;
  version: number;
  fileUrl: string;
  fileSize: number;
  uploadedById: string;
  uploadedByName: string;
  createdAt: string;
  updatedAt: string;
}

export type ContractType = 'fixed' | 'success' | 'package' | 'hourly';
export type ContractStatus = 'draft' | 'sent' | 'signed' | 'cancelled';

export interface Contract {
  id: string;
  clientId: string;
  clientName: string;
  caseId?: string;
  caseName?: string;
  type: ContractType;
  status: ContractStatus;
  totalValue: number;
  downPayment: number;
  installments: number;
  lateFee?: number;
  interestRate?: number;
  signedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type InvoiceStatus = 'pending' | 'paid' | 'overdue' | 'renegotiated';
export type PaymentMethod = 'pix' | 'card' | 'boleto' | 'transfer';

export interface Invoice {
  id: string;
  contractId: string;
  clientId: string;
  clientName: string;
  installmentNumber: number;
  totalInstallments: number;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
  paidAt?: string;
  paymentMethod?: PaymentMethod;
  receiptUrl?: string;
  createdAt: string;
}

export interface TimelineEvent {
  id: string;
  clientId: string;
  caseId?: string;
  type: 'call' | 'meeting' | 'whatsapp' | 'email' | 'note' | 'status_change' | 'document';
  title: string;
  description: string;
  nextStep?: string;
  userId: string;
  userName: string;
  attachments: string[];
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  module: string;
  details: string;
  ipAddress?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalClients: number;
  activeCases: number;
  pendingTasks: number;
  upcomingDeadlines: number;
  monthlyRevenue: number;
  overdueInvoices: number;
  conversionRate: number;
  openTickets: number;
}

export interface ChartData {
  name: string;
  value: number;
}
