import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronDown,
  Calendar,
  Plus,
  Upload,
  CheckSquare,
  Clock,
  FileText,
  ListTodo,
  FileStack,
  History,
  Phone,
  Mail,
  MessageCircle,
  User,
  Users,
} from 'lucide-react';
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  Badge,
  Tabs,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  StatusBadge,
  Modal,
  Select,
  Textarea,
  Input,
  DatePicker,
  DropdownMenu,
  ProgressBar,
  EmptyState,
} from '@/components/ui';
import { formatDate, formatDateTime } from '@/utils/formatters';
import type {
  Case,
  Task,
  Deadline,
  Document,
  TimelineEvent,
} from '@/types';

const CASE_STATUS_MAP: Record<string, { label: string; className: string }> = {
  triage: { label: 'Triagem', className: 'bg-blue-50 text-blue-600' },
  documentation: { label: 'Documentação', className: 'bg-blue-50 text-blue-600' },
  elaboration: { label: 'Elaboração', className: 'bg-amber-50 text-amber-600' },
  review: { label: 'Revisão', className: 'bg-amber-50 text-amber-700' },
  filed: { label: 'Protocolado', className: 'bg-amber-50 text-amber-700' },
  in_progress: { label: 'Em Andamento', className: 'bg-blue-900/10 text-[#0B2A5B]' },
  awaiting_client: { label: 'Aguardando Cliente', className: 'bg-amber-50 text-amber-600' },
  awaiting_court: { label: 'Aguardando Tribunal', className: 'bg-amber-50 text-amber-600' },
  closed: { label: 'Encerrado', className: 'bg-emerald-50 text-emerald-600' },
  archived: { label: 'Arquivado', className: 'bg-gray-100 text-gray-500' },
};

const CASE_AREA_MAP: Record<string, string> = {
  family: 'Família',
  labor: 'Trabalhista',
  social_security: 'Previdenciário',
  civil: 'Cível',
  criminal: 'Penal',
  tax: 'Tributário',
  consumer: 'Consumidor',
  real_estate: 'Imobiliário',
  corporate: 'Empresarial',
  other: 'Outro',
};

const WORKFLOW_STEPS = [
  'triage',
  'documentation',
  'elaboration',
  'review',
  'filed',
  'in_progress',
  'awaiting_client',
  'awaiting_court',
  'closed',
  'archived',
] as const;

const TASK_PRIORITY_MAP: Record<string, { label: string; className: string }> = {
  low: { label: 'Baixa', className: 'bg-gray-100 text-gray-500' },
  medium: { label: 'Média', className: 'bg-blue-50 text-blue-600' },
  high: { label: 'Alta', className: 'bg-amber-50 text-amber-600' },
  urgent: { label: 'Urgente', className: 'bg-red-50 text-red-600' },
};

const TASK_STATUS_MAP: Record<string, { label: string; className: string }> = {
  pending: { label: 'Pendente', className: 'bg-gray-100 text-gray-500' },
  in_progress: { label: 'Em Andamento', className: 'bg-blue-900/10 text-[#0B2A5B]' },
  completed: { label: 'Concluída', className: 'bg-emerald-50 text-emerald-600' },
  cancelled: { label: 'Cancelada', className: 'bg-red-50 text-red-600' },
};

const DEADLINE_TYPE_MAP: Record<string, string> = {
  procedural: 'Procedimental',
  internal: 'Interno',
  hearing: 'Audiência',
};

const DOC_CATEGORY_MAP: Record<string, string> = {
  procuration: 'Procuração',
  contract: 'Contrato',
  petition: 'Petição',
  decision: 'Decisão',
  receipt: 'Recibo',
  proof: 'Comprovante',
  other: 'Outro',
};

const TIMELINE_TYPE_MAP: Record<string, { icon: typeof Phone; label: string }> = {
  call: { icon: Phone, label: 'Ligação' },
  meeting: { icon: Calendar, label: 'Reunião' },
  whatsapp: { icon: MessageCircle, label: 'WhatsApp' },
  email: { icon: Mail, label: 'E-mail' },
  note: { icon: FileText, label: 'Nota' },
  status_change: { icon: History, label: 'Status' },
  document: { icon: FileStack, label: 'Documento' },
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const ALL_CASES: Case[] = [
  {
    id: 'case-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    area: 'civil',
    serviceType: 'Ação de Despejo',
    title: 'Despejo por Falta de Pagamento',
    description:
      'Ação de despejo por falta de pagamento de aluguel. Inquilino em atraso há 4 meses. Cliente proprietário autorizou prosseguimento com ação judicial após tentativas de notificação extrajudicial.',
    opposingParty: 'João da Silva',
    opposingPartyContact: '(11) 99999-0000',
    status: 'in_progress',
    processNumber: '1234567-89.2025.8.26.0100',
    court: '1ª Vara Cível do Foro Central',
    jurisdiction: 'São Paulo',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    assistantId: 'user-3',
    assistantName: 'Ana Paula Rodrigues',
    tags: ['despejo', 'aluguel', 'inadimplência'],
    startDate: '2025-06-15',
    filingDate: '2025-07-20',
    hearingDate: '2026-03-10',
    createdAt: '2025-06-10T10:00:00Z',
    updatedAt: '2026-02-20T14:30:00Z',
  },
  {
    id: 'case-2',
    clientId: 'client-2',
    clientName: 'Juliana Mendes Ferreira',
    area: 'family',
    serviceType: 'Divórcio Consensual',
    title: 'Divórcio Consensual - Juliana e Ex-Cônjuge',
    description: 'Divórcio consensual com partilha de bens. Sem filhos menores.',
    opposingParty: 'Rafael Mendes Ferreira',
    status: 'documentation',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['divórcio', 'partilha', 'consensual'],
    startDate: '2025-09-01',
    createdAt: '2025-08-28T14:00:00Z',
    updatedAt: '2026-02-22T11:00:00Z',
  },
  {
    id: 'case-3',
    clientId: 'client-3',
    clientName: 'Pedro Henrique Lima',
    area: 'labor',
    serviceType: 'Reclamação Trabalhista',
    title: 'Reclamação - Horas Extras e Verbas Rescisórias',
    description: 'Reclamação trabalhista por não pagamento de horas extras e verbas rescisórias.',
    opposingParty: 'Tech Solutions Ltda',
    status: 'filed',
    processNumber: '0001234-56.2025.5.02.0051',
    court: '1ª Vara do Trabalho de Belo Horizonte',
    jurisdiction: 'Belo Horizonte',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['trabalhista', 'horas extras', 'rescisão'],
    startDate: '2025-04-10',
    filingDate: '2025-05-15',
    createdAt: '2025-04-05T09:00:00Z',
    updatedAt: '2026-02-18T16:00:00Z',
  },
  {
    id: 'case-4',
    clientId: 'client-4',
    clientName: 'Fernanda Souza Silva',
    area: 'consumer',
    serviceType: 'Ação Consumerista',
    title: 'Indenização por Produto Defeituoso',
    description: 'Ação de indenização por produto defeituoso que causou acidente.',
    opposingParty: 'MegaStore Comércio S.A.',
    status: 'triage',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['consumidor', 'indenização', 'produto defeituoso'],
    startDate: '2026-02-10',
    createdAt: '2026-02-10T10:00:00Z',
    updatedAt: '2026-02-10T10:00:00Z',
  },
  {
    id: 'case-5',
    clientId: 'client-5',
    clientName: 'Marcos Vinícius Pereira',
    area: 'social_security',
    serviceType: 'Benefício Previdenciário',
    title: 'Aposentadoria por Idade - Revisão',
    description: 'Revisão de benefício de aposentadoria por idade. Cliente já recebe valor abaixo do esperado.',
    status: 'awaiting_court',
    processNumber: '9876543-21.2024.8.21.7000',
    court: '1ª Vara Federal de Porto Alegre',
    jurisdiction: 'Porto Alegre',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['previdenciário', 'aposentadoria', 'revisão'],
    startDate: '2024-11-20',
    filingDate: '2025-01-15',
    hearingDate: '2026-03-15',
    createdAt: '2024-11-15T14:00:00Z',
    updatedAt: '2026-02-25T09:00:00Z',
  },
  {
    id: 'case-6',
    clientId: 'client-6',
    clientName: 'Camila Ribeiro Oliveira',
    area: 'family',
    serviceType: 'Pensão Alimentícia',
    title: 'Revisão de Pensão Alimentícia',
    description: 'Revisão de valor de pensão alimentícia em face da mudança de situação financeira.',
    opposingParty: 'Ex-cônjuge',
    status: 'elaboration',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['alimentos', 'revisão', 'família'],
    startDate: '2025-12-01',
    createdAt: '2025-11-28T11:00:00Z',
    updatedAt: '2026-02-24T15:00:00Z',
  },
  {
    id: 'case-7',
    clientId: 'client-7',
    clientName: 'Ricardo Gomes Martins',
    area: 'real_estate',
    serviceType: 'Compra e Venda',
    title: 'Contrato de Compra e Venda Imobiliária',
    description: 'Assessoria na compra de imóvel residencial. Revisão de contrato.',
    status: 'review',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['imobiliário', 'compra', 'venda'],
    startDate: '2026-01-15',
    createdAt: '2026-01-15T09:00:00Z',
    updatedAt: '2026-02-20T10:30:00Z',
  },
  {
    id: 'case-8',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    area: 'civil',
    serviceType: 'Cobrança',
    title: 'Ação de Cobrança - Contrato de Prestação de Serviços',
    description: 'Cobrança de valores referentes a contrato de prestação de serviços não pagos.',
    opposingParty: 'Construtora Alpha S.A.',
    status: 'closed',
    processNumber: '5555555-55.2024.8.26.0100',
    court: '2ª Vara Cível',
    jurisdiction: 'São Paulo',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['cobrança', 'contrato', 'prestação de serviços'],
    startDate: '2024-03-10',
    filingDate: '2024-04-20',
    closingDate: '2025-11-30',
    createdAt: '2024-03-05T10:00:00Z',
    updatedAt: '2025-11-30T16:00:00Z',
  },
  {
    id: 'case-9',
    clientId: 'client-3',
    clientName: 'Pedro Henrique Lima',
    area: 'corporate',
    serviceType: 'Sociedade',
    title: 'Dissolução de Sociedade - Conflito entre Sócios',
    description: 'Processo de dissolução de sociedade e partilha de ativos.',
    opposingParty: 'Sócio - José Carlos',
    status: 'awaiting_client',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['sociedade', 'dissolução', 'empresarial'],
    startDate: '2025-08-01',
    createdAt: '2025-07-25T14:00:00Z',
    updatedAt: '2026-02-22T11:45:00Z',
  },
  {
    id: 'case-10',
    clientId: 'client-8',
    clientName: 'Patrícia Santos Nascimento',
    area: 'labor',
    serviceType: 'Reclamação Trabalhista',
    title: 'Reclamação - Rescisão Indireta',
    description: 'Reclamação trabalhista por rescisão indireta do contrato de trabalho.',
    opposingParty: 'Clínica Saúde Ltda',
    status: 'elaboration',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    assistantId: 'user-3',
    assistantName: 'Ana Paula Rodrigues',
    tags: ['trabalhista', 'rescisão indireta'],
    startDate: '2026-01-20',
    createdAt: '2026-01-20T10:00:00Z',
    updatedAt: '2026-02-26T09:00:00Z',
  },
  {
    id: 'case-11',
    clientId: 'client-2',
    clientName: 'Juliana Mendes Ferreira',
    area: 'consumer',
    serviceType: 'Indenização',
    title: 'Indenização por Danos Morais - Banco',
    description: 'Ação de indenização por negativação indevida e danos morais.',
    opposingParty: 'Banco Nacional S.A.',
    status: 'archived',
    processNumber: '1111111-11.2023.8.26.0100',
    court: '3ª Vara Cível',
    jurisdiction: 'Rio de Janeiro',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['consumidor', 'indenização', 'danos morais'],
    startDate: '2023-06-01',
    filingDate: '2023-07-15',
    closingDate: '2025-06-30',
    createdAt: '2023-05-28T10:00:00Z',
    updatedAt: '2025-07-01T10:00:00Z',
  },
  {
    id: 'case-12',
    clientId: 'client-6',
    clientName: 'Camila Ribeiro Oliveira',
    area: 'family',
    serviceType: 'Guarda',
    title: 'Ação de Guarda - Alteração',
    description: 'Alteração de guarda compartilhada para guarda unilateral.',
    opposingParty: 'Ex-cônjuge',
    status: 'in_progress',
    processNumber: '2222222-22.2025.8.07.0001',
    court: 'Vara de Família',
    jurisdiction: 'Brasília',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['guarda', 'família', 'alteração'],
    startDate: '2025-10-15',
    filingDate: '2025-11-20',
    createdAt: '2025-10-10T14:00:00Z',
    updatedAt: '2026-02-23T16:30:00Z',
  },
];

const CASES_MAP = new Map(ALL_CASES.map((c) => [c.id, c]));


const mockTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Enviar notificação ao inquilino',
    caseId: 'case-1',
    assignedToId: 'user-2',
    assignedToName: 'Dr. Carlos Eduardo Santos',
    priority: 'high',
    status: 'completed',
    dueDate: '2026-02-20',
    completedAt: '2026-02-19T14:00:00Z',
    comments: [],
    attachments: [],
    createdAt: '2026-02-15T10:00:00Z',
    updatedAt: '2026-02-19T14:00:00Z',
  },
  {
    id: 'task-2',
    title: 'Atualizar andamento processual no TJSP',
    caseId: 'case-1',
    assignedToId: 'user-3',
    assignedToName: 'Ana Paula Rodrigues',
    priority: 'medium',
    status: 'in_progress',
    dueDate: '2026-03-02',
    comments: [],
    attachments: [],
    createdAt: '2026-02-23T10:00:00Z',
    updatedAt: '2026-02-23T10:00:00Z',
  },
  {
    id: 'task-3',
    title: 'Preparar contestação do réu',
    caseId: 'case-1',
    assignedToId: 'user-2',
    assignedToName: 'Dr. Carlos Eduardo Santos',
    priority: 'high',
    status: 'pending',
    dueDate: '2026-03-05',
    comments: [],
    attachments: [],
    createdAt: '2026-02-20T14:00:00Z',
    updatedAt: '2026-02-20T14:00:00Z',
  },
  {
    id: 'task-4',
    title: 'Solicitar documentos atualizados ao cliente',
    caseId: 'case-1',
    assignedToId: 'user-3',
    assignedToName: 'Ana Paula Rodrigues',
    priority: 'low',
    status: 'pending',
    dueDate: '2026-02-28',
    comments: [],
    attachments: [],
    createdAt: '2026-02-24T09:00:00Z',
    updatedAt: '2026-02-24T09:00:00Z',
  },
  {
    id: 'task-5',
    title: 'Revisar petição inicial',
    caseId: 'case-1',
    assignedToId: 'user-2',
    assignedToName: 'Dr. Carlos Eduardo Santos',
    priority: 'medium',
    status: 'completed',
    dueDate: '2025-07-15',
    completedAt: '2025-07-14T16:00:00Z',
    comments: [],
    attachments: [],
    createdAt: '2025-07-10T10:00:00Z',
    updatedAt: '2025-07-14T16:00:00Z',
  },
  {
    id: 'task-6',
    title: 'Agendar audiência de conciliação',
    caseId: 'case-1',
    assignedToId: 'user-3',
    assignedToName: 'Ana Paula Rodrigues',
    priority: 'urgent',
    status: 'in_progress',
    dueDate: '2026-03-01',
    comments: [],
    attachments: [],
    createdAt: '2026-02-25T11:00:00Z',
    updatedAt: '2026-02-25T11:00:00Z',
  },
];

const mockDeadlines: Deadline[] = [
  {
    id: 'dl-1',
    title: 'Prazo para contestação - Despejo',
    type: 'procedural',
    caseId: 'case-1',
    caseName: 'Despejo por Falta de Pagamento',
    date: '2026-03-05',
    responsibleId: 'user-2',
    responsibleName: 'Dr. Carlos Eduardo Santos',
    priority: 'high',
    completed: false,
    attachments: [],
    createdAt: '2026-02-15T10:00:00Z',
  },
  {
    id: 'dl-2',
    title: 'Reunião interna - Casos em andamento',
    type: 'internal',
    caseId: 'case-1',
    caseName: 'Despejo por Falta de Pagamento',
    date: '2026-02-28',
    time: '14:00',
    location: 'Escritório - Sala de Reuniões',
    responsibleId: 'user-2',
    responsibleName: 'Dr. Carlos Eduardo Santos',
    priority: 'medium',
    completed: false,
    attachments: [],
    createdAt: '2026-02-20T10:00:00Z',
  },
  {
    id: 'dl-3',
    title: 'Audiência de Conciliação',
    type: 'hearing',
    caseId: 'case-1',
    caseName: 'Despejo por Falta de Pagamento',
    date: '2026-03-10',
    time: '09:00',
    location: '1ª Vara Cível do Foro Central',
    responsibleId: 'user-2',
    responsibleName: 'Dr. Carlos Eduardo Santos',
    priority: 'urgent',
    completed: false,
    notes: 'Levar documentação completa do imóvel.',
    attachments: [],
    createdAt: '2026-02-01T10:00:00Z',
  },
  {
    id: 'dl-4',
    title: 'Prazo para juntada de documentos',
    type: 'procedural',
    caseId: 'case-1',
    caseName: 'Despejo por Falta de Pagamento',
    date: '2026-02-20',
    responsibleId: 'user-3',
    responsibleName: 'Ana Paula Rodrigues',
    priority: 'high',
    completed: true,
    notes: 'Documentos entregues em 18/02.',
    attachments: [],
    createdAt: '2026-02-10T10:00:00Z',
  },
  {
    id: 'dl-5',
    title: 'Manifestação sobre recurso',
    type: 'procedural',
    caseId: 'case-1',
    caseName: 'Despejo por Falta de Pagamento',
    date: '2026-03-15',
    responsibleId: 'user-2',
    responsibleName: 'Dr. Carlos Eduardo Santos',
    priority: 'medium',
    completed: false,
    attachments: [],
    createdAt: '2026-02-18T10:00:00Z',
  },
];

const mockDocuments: Document[] = [
  {
    id: 'doc-1',
    name: 'Procuração Roberto Costa',
    type: 'application/pdf',
    category: 'procuration',
    caseId: 'case-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    version: 1,
    fileUrl: '/documents/procuracao-roberto.pdf',
    fileSize: 245000,
    uploadedById: 'user-3',
    uploadedByName: 'Ana Paula Rodrigues',
    createdAt: '2025-06-12T10:00:00Z',
    updatedAt: '2025-06-12T10:00:00Z',
  },
  {
    id: 'doc-2',
    name: 'Petição Inicial - Ação de Despejo',
    type: 'application/pdf',
    category: 'petition',
    caseId: 'case-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    version: 2,
    fileUrl: '/documents/peticao-despejo.pdf',
    fileSize: 520000,
    uploadedById: 'user-2',
    uploadedByName: 'Dr. Carlos Eduardo Santos',
    createdAt: '2025-07-18T09:00:00Z',
    updatedAt: '2025-07-19T11:00:00Z',
  },
  {
    id: 'doc-3',
    name: 'Contrato de Aluguel',
    type: 'application/pdf',
    category: 'contract',
    caseId: 'case-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    version: 1,
    fileUrl: '/documents/contrato-aluguel.pdf',
    fileSize: 180000,
    uploadedById: 'user-3',
    uploadedByName: 'Ana Paula Rodrigues',
    createdAt: '2025-06-10T14:00:00Z',
    updatedAt: '2025-06-10T14:00:00Z',
  },
  {
    id: 'doc-4',
    name: 'Comprovante de Notificação Extrajudicial',
    type: 'image/jpeg',
    category: 'receipt',
    caseId: 'case-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    version: 1,
    fileUrl: '/documents/notificacao-extrajudicial.jpg',
    fileSize: 85000,
    uploadedById: 'user-2',
    uploadedByName: 'Dr. Carlos Eduardo Santos',
    createdAt: '2026-02-18T16:00:00Z',
    updatedAt: '2026-02-18T16:00:00Z',
  },
  {
    id: 'doc-5',
    name: 'Decisão - Citação do Réu',
    type: 'application/pdf',
    category: 'decision',
    caseId: 'case-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    version: 1,
    fileUrl: '/documents/decisao-citacao.pdf',
    fileSize: 320000,
    uploadedById: 'user-3',
    uploadedByName: 'Ana Paula Rodrigues',
    createdAt: '2026-02-20T10:00:00Z',
    updatedAt: '2026-02-20T10:00:00Z',
  },
];

const mockTimelineEvents: TimelineEvent[] = [
  {
    id: 'ev-1',
    clientId: 'client-1',
    caseId: 'case-1',
    type: 'call',
    title: 'Ligação com cliente',
    description:
      'Cliente confirmou que inquilino continua inadimplente. Autorizou prosseguimento com ação.',
    nextStep: 'Aguardar citação do réu.',
    userId: 'user-2',
    userName: 'Dr. Carlos Eduardo Santos',
    attachments: [],
    createdAt: '2026-02-20T14:30:00Z',
  },
  {
    id: 'ev-2',
    clientId: 'client-1',
    caseId: 'case-1',
    type: 'document',
    title: 'Documento adicionado',
    description: 'Decisão de citação do réu anexada ao processo.',
    userId: 'user-3',
    userName: 'Ana Paula Rodrigues',
    attachments: ['/documents/decisao-citacao.pdf'],
    createdAt: '2026-02-20T10:00:00Z',
  },
  {
    id: 'ev-3',
    clientId: 'client-1',
    caseId: 'case-1',
    type: 'whatsapp',
    title: 'Mensagem via WhatsApp',
    description: 'Cliente enviou comprovante de notificação extrajudicial.',
    userId: 'user-3',
    userName: 'Ana Paula Rodrigues',
    attachments: [],
    createdAt: '2026-02-18T09:15:00Z',
  },
  {
    id: 'ev-4',
    clientId: 'client-1',
    caseId: 'case-1',
    type: 'status_change',
    title: 'Status alterado',
    description: 'Caso movido para Em Andamento após protocolo da petição.',
    userId: 'user-2',
    userName: 'Dr. Carlos Eduardo Santos',
    attachments: [],
    createdAt: '2025-07-20T16:00:00Z',
  },
  {
    id: 'ev-5',
    clientId: 'client-1',
    caseId: 'case-1',
    type: 'meeting',
    title: 'Reunião de acompanhamento',
    description: 'Reunião para assinatura da petição inicial e procuração.',
    nextStep: 'Protocolizar no fórum.',
    userId: 'user-2',
    userName: 'Dr. Carlos Eduardo Santos',
    attachments: [],
    createdAt: '2025-07-15T11:00:00Z',
  },
  {
    id: 'ev-6',
    clientId: 'client-1',
    caseId: 'case-1',
    type: 'document',
    title: 'Documento adicionado',
    description: 'Procuração e contrato de aluguel anexados.',
    userId: 'user-3',
    userName: 'Ana Paula Rodrigues',
    attachments: [],
    createdAt: '2025-06-12T10:00:00Z',
  },
  {
    id: 'ev-7',
    clientId: 'client-1',
    caseId: 'case-1',
    type: 'call',
    title: 'Ligação inicial',
    description: 'Cliente relatou inadimplência do inquilino. Solicitou orientação jurídica.',
    nextStep: 'Agendar reunião para análise dos documentos.',
    userId: 'user-2',
    userName: 'Dr. Carlos Eduardo Santos',
    attachments: [],
    createdAt: '2025-06-08T14:00:00Z',
  },
  {
    id: 'ev-8',
    clientId: 'client-1',
    caseId: 'case-1',
    type: 'status_change',
    title: 'Caso criado',
    description: 'Caso aberto após triagem inicial. Área: Cível - Ação de Despejo.',
    userId: 'user-2',
    userName: 'Dr. Carlos Eduardo Santos',
    attachments: [],
    createdAt: '2025-06-10T10:00:00Z',
  },
];

const TABS = [
  { id: 'resumo', label: 'Resumo', icon: FileText },
  { id: 'tarefas', label: 'Tarefas', icon: ListTodo },
  { id: 'prazos', label: 'Prazos', icon: Clock },
  { id: 'documentos', label: 'Documentos', icon: FileStack },
  { id: 'timeline', label: 'Timeline', icon: History },
];

const STATUS_DROPDOWN_ITEMS = Object.entries(CASE_STATUS_MAP).map(
  ([value, { label }]) => ({ id: value, label, onClick: () => {} })
);

const ATTENDANCE_TYPE_OPTIONS = [
  { value: 'call', label: 'Ligação' },
  { value: 'meeting', label: 'Reunião' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'email', label: 'E-mail' },
  { value: 'note', label: 'Nota' },
];

function MiniCalendar({ deadlines }: { deadlines: Deadline[] }) {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const deadlineDates = new Set(
    deadlines.map((d) => d.date).filter((d) => d.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`))
  );

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  return (
    <div className="rounded-lg border border-gray-200 p-3 bg-gray-50/50">
      <p className="text-sm font-medium text-gray-900 mb-2">
        {new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(currentDate)}
      </p>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {weekDays.map((w) => (
          <span key={w} className="text-gray-500 font-medium py-1">
            {w}
          </span>
        ))}
        {days.map((d, i) => {
          if (d === null) return <span key={`empty-${i}`} />;
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          const hasDeadline = deadlineDates.has(dateStr);
          const isToday = d === currentDate.getDate();
          return (
            <span
              key={d}
              className={`py-1 rounded ${
                isToday ? 'bg-[#1E63D6] text-white' : hasDeadline ? 'bg-amber-50/50 text-amber-700 font-medium' : 'text-gray-900'
              }`}
            >
              {d}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function CaseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('resumo');
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState(false);
  const [isNewDeadlineModalOpen, setIsNewDeadlineModalOpen] = useState(false);
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);

  const caseData = id ? CASES_MAP.get(id) ?? null : null;
  const hasFullDetail = id === 'case-1';

  if (!id || !caseData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <p className="text-gray-500">Caso não encontrado.</p>
        <Link
          to="/cases"
          className="inline-flex items-center gap-2 text-[#1E63D6] hover:text-[#1550B0] font-medium"
        >
          <ArrowLeft className="size-4" />
          Voltar aos casos
        </Link>
      </div>
    );
  }

  const currentStepIndex = WORKFLOW_STEPS.indexOf(caseData.status as (typeof WORKFLOW_STEPS)[number]);
  const tasksCompleted = mockTasks.filter((t) => t.status === 'completed').length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <Link
        to="/cases"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-[#1E63D6] transition-colors font-medium"
      >
        <ArrowLeft className="size-4" />
        Voltar
      </Link>

      <Card padding="lg" className="border-l-4 border-l-[#1E63D6]">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 break-words">{caseData.title}</h1>
                <Badge variant="default" size="md">
                  {CASE_AREA_MAP[caseData.area]}
                </Badge>
                <StatusBadge
                  status={caseData.status}
                  statusMap={CASE_STATUS_MAP}
                  className="px-3 py-1.5 text-base"
                />
              </div>
              {caseData.processNumber && (
                <p className="text-sm text-gray-500 font-mono">
                  Processo: {caseData.processNumber}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1.5">
              <User className="size-4 text-gray-500" />
              <Link to={`/clients/${caseData.clientId}`} className="text-[#1E63D6] hover:underline">
                {caseData.clientName}
              </Link>
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="size-4 text-gray-500" />
              Responsável: {caseData.lawyerName}
            </span>
            {caseData.assistantName && (
              <span className="flex items-center gap-1.5">
                Assistente: {caseData.assistantName}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar className="size-4 text-gray-500" />
              Início: {formatDate(caseData.startDate)}
            </span>
            <span className="flex items-center gap-1.5">
              Atualizado: {formatDate(caseData.updatedAt)}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200">
            <DropdownMenu
              trigger={
                <Button variant="secondary" size="sm" iconRight={<ChevronDown className="size-4" />}>
                  Alterar Status
                </Button>
              }
              items={STATUS_DROPDOWN_ITEMS}
            />
            <Button
              variant="secondary"
              size="sm"
              iconLeft={<Clock className="size-4" />}
              onClick={() => setIsNewDeadlineModalOpen(true)}
            >
              Adicionar Prazo
            </Button>
            <Button
              variant="secondary"
              size="sm"
              iconLeft={<CheckSquare className="size-4" />}
              onClick={() => setIsNewTaskModalOpen(true)}
            >
              Criar Tarefa
            </Button>
            <Button
              variant="secondary"
              size="sm"
              iconLeft={<Upload className="size-4" />}
            >
              Upload Documento
            </Button>
          </div>
        </div>
      </Card>

      <Tabs tabs={TABS} activeTabId={activeTab} onTabChange={setActiveTab}>
        <AnimatePresence mode="wait">
          {activeTab === 'resumo' && (
            <motion.div
              key="resumo"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader title="Detalhes do Caso" />
                  <CardBody className="space-y-4">
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-1">Descrição</p>
                      <p className="text-sm text-gray-900">{caseData.description}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs font-medium text-gray-500">Parte contrária</p>
                        <p className="text-sm text-gray-900">{caseData.opposingParty ?? '—'}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-500">Vara</p>
                        <p className="text-sm text-gray-900">{caseData.court ?? '—'}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-500">Comarca</p>
                        <p className="text-sm text-gray-900">{caseData.jurisdiction ?? '—'}</p>
                      </div>
                    </div>
                  </CardBody>
                </Card>

                <Card>
                  <CardHeader title="Fluxo do Processo" />
                  <CardBody>
                    <div className="flex items-center gap-1 overflow-x-auto pb-2">
                      {WORKFLOW_STEPS.map((step, idx) => {
                        const isActive = idx === currentStepIndex;
                        const isPast = idx < currentStepIndex;
                        return (
                          <div key={step} className="flex items-center shrink-0">
                            <div
                              className={`flex flex-col items-center rounded-lg px-2 py-2 min-w-[70px] transition-colors ${
                                isActive ? 'bg-blue-50 ring-2 ring-[#1E63D6]' : isPast ? 'bg-emerald-50' : 'bg-gray-50'
                              }`}
                            >
                              <span
                                className={`text-xs font-medium ${
                                  isActive ? 'text-[#1E63D6]' : isPast ? 'text-emerald-600' : 'text-gray-500'
                                }`}
                              >
                                {CASE_STATUS_MAP[step]?.label ?? step}
                              </span>
                            </div>
                            {idx < WORKFLOW_STEPS.length - 1 && (
                              <div
                                className={`w-4 h-0.5 mx-0.5 ${
                                  isPast ? 'bg-emerald-600' : 'bg-gray-100'
                                }`}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardBody>
                </Card>
              </div>

              <Card>
                <CardHeader title="Tags" />
                <CardBody>
                  <div className="flex flex-wrap gap-2">
                    {caseData.tags.map((tag) => (
                      <Badge key={tag} variant="default" size="sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader title="Datas Importantes" />
                <CardBody>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-3 rounded-lg bg-gray-50/50">
                      <p className="text-xs font-medium text-gray-500">Início</p>
                      <p className="text-sm font-medium text-gray-900">
                        {formatDate(caseData.startDate)}
                      </p>
                    </div>
                    {caseData.filingDate && (
                      <div className="p-3 rounded-lg bg-gray-50/50">
                        <p className="text-xs font-medium text-gray-500">Protocolo</p>
                        <p className="text-sm font-medium text-gray-900">
                          {formatDate(caseData.filingDate)}
                        </p>
                      </div>
                    )}
                    {caseData.hearingDate && (
                      <div className="p-3 rounded-lg bg-amber-50">
                        <p className="text-xs font-medium text-gray-500">Audiência</p>
                        <p className="text-sm font-medium text-amber-700">
                          {formatDate(caseData.hearingDate)}
                        </p>
                      </div>
                    )}
                    {caseData.closingDate && (
                      <div className="p-3 rounded-lg bg-emerald-50">
                        <p className="text-xs font-medium text-gray-500">Encerramento</p>
                        <p className="text-sm font-medium text-emerald-600">
                          {formatDate(caseData.closingDate)}
                        </p>
                      </div>
                    )}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          )}

          {activeTab === 'tarefas' && (
            <motion.div
              key="tarefas"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {hasFullDetail ? (
                <>
                  <div className="flex items-center justify-between">
                    <ProgressBar
                      value={tasksCompleted}
                      max={mockTasks.length}
                      label="Tarefas concluídas"
                      variant="success"
                    />
                    <Button
                      variant="primary"
                      size="sm"
                      iconLeft={<Plus className="size-4" />}
                      onClick={() => setIsNewTaskModalOpen(true)}
                    >
                      Nova Tarefa
                    </Button>
                  </div>
                  <Card padding="none">
                    <Table>
                  <TableHeader>
                    <TableRow>
                      <TableCell header>Tarefa</TableCell>
                      <TableCell header>Prioridade</TableCell>
                      <TableCell header>Status</TableCell>
                      <TableCell header>Responsável</TableCell>
                      <TableCell header>Vencimento</TableCell>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockTasks.map((t) => (
                      <TableRow key={t.id}>
                        <TableCell className="font-medium">{t.title}</TableCell>
                        <TableCell>
                          <StatusBadge status={t.priority} statusMap={TASK_PRIORITY_MAP} />
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={t.status} statusMap={TASK_STATUS_MAP} />
                        </TableCell>
                        <TableCell className="text-gray-600">{t.assignedToName}</TableCell>
                        <TableCell className="text-gray-500">{formatDate(t.dueDate)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
                </>
              ) : (
                <EmptyState
                  icon={ListTodo}
                  title="Nenhuma tarefa"
                  description="As tarefas deste caso serão exibidas aqui."
                  action={
                    <Button
                      variant="primary"
                      size="sm"
                      iconLeft={<Plus className="size-4" />}
                      onClick={() => setIsNewTaskModalOpen(true)}
                    >
                      Nova Tarefa
                    </Button>
                  }
                />
              )}
            </motion.div>
          )}

          {activeTab === 'prazos' && (
            <motion.div
              key="prazos"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {hasFullDetail ? (
                <>
                  <div className="lg:col-span-2 space-y-4">
                    <div className="flex justify-end">
                      <Button
                        variant="primary"
                        size="sm"
                        iconLeft={<Plus className="size-4" />}
                        onClick={() => setIsNewDeadlineModalOpen(true)}
                      >
                        Novo Prazo
                      </Button>
                    </div>
                    <Card padding="none">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableCell header>Prazo</TableCell>
                        <TableCell header>Tipo</TableCell>
                        <TableCell header>Data</TableCell>
                        <TableCell header>Responsável</TableCell>
                        <TableCell header>Prioridade</TableCell>
                        <TableCell header>Status</TableCell>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockDeadlines.map((d) => (
                        <TableRow key={d.id}>
                          <TableCell className="font-medium">{d.title}</TableCell>
                          <TableCell>
                            <Badge variant="default" size="sm">
                              {DEADLINE_TYPE_MAP[d.type]}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {d.time ? `${formatDate(d.date)} ${d.time}` : formatDate(d.date)}
                          </TableCell>
                          <TableCell className="text-gray-600">{d.responsibleName}</TableCell>
                          <TableCell>
                            <StatusBadge status={d.priority} statusMap={TASK_PRIORITY_MAP} />
                          </TableCell>
                          <TableCell>
                            {d.completed ? (
                              <Badge variant="success" size="sm">Concluído</Badge>
                            ) : (
                              <Badge variant="warning" size="sm">Pendente</Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                    </Table>
                </Card>
              </div>
              <div>
                <MiniCalendar deadlines={mockDeadlines} />
              </div>
                </>
              ) : (
                <div className="lg:col-span-3">
                  <EmptyState
                    icon={Clock}
                    title="Nenhum prazo"
                    description="Os prazos deste caso serão exibidos aqui."
                    action={
                      <Button
                        variant="primary"
                        size="sm"
                        iconLeft={<Plus className="size-4" />}
                        onClick={() => setIsNewDeadlineModalOpen(true)}
                      >
                        Novo Prazo
                      </Button>
                    }
                  />
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'documentos' && (
            <motion.div
              key="documentos"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {hasFullDetail ? (
                <>
                  <div className="flex justify-end">
                    <Button variant="primary" size="sm" iconLeft={<Upload className="size-4" />}>
                      Upload
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockDocuments.map((doc, idx) => (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                      <CardBody className="flex flex-col gap-2">
                        <div className="flex items-start gap-3">
                          <div className="shrink-0 size-12 rounded-lg bg-blue-900/10 flex items-center justify-center">
                            <FileStack className="size-6 text-[#0B2A5B]" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-gray-900 truncate">{doc.name}</p>
                            <Badge variant="default" size="sm" className="mt-1">
                              {DOC_CATEGORY_MAP[doc.category] ?? doc.category}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>v{doc.version}</span>
                          <span>{formatDate(doc.createdAt)}</span>
                          <span>{formatFileSize(doc.fileSize)}</span>
                        </div>
                      </CardBody>
                    </Card>
                  </motion.div>
                ))}
              </div>
                </>
              ) : (
                <EmptyState
                  icon={FileStack}
                  title="Nenhum documento"
                  description="Os documentos deste caso serão exibidos aqui."
                  action={
                    <Button variant="primary" size="sm" iconLeft={<Upload className="size-4" />}>
                      Upload
                    </Button>
                  }
                />
              )}
            </motion.div>
          )}

          {activeTab === 'timeline' && (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {hasFullDetail ? (
                <>
                  <div className="flex justify-end">
                    <Button
                      variant="primary"
                      size="sm"
                      iconLeft={<Plus className="size-4" />}
                      onClick={() => setIsAttendanceModalOpen(true)}
                    >
                      Registrar Atendimento
                    </Button>
                  </div>
                  <div className="relative pl-6 border-l-2 border-gray-200 space-y-0">
                {mockTimelineEvents.map((event, idx) => {
                  const typeConfig = TIMELINE_TYPE_MAP[event.type];
                  const Icon = typeConfig?.icon ?? FileText;
                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="relative -left-6 flex gap-4 pb-8 last:pb-0"
                    >
                      <div className="shrink-0 size-10 rounded-full bg-blue-900/10 flex items-center justify-center ring-4 ring-white">
                        <Icon className="size-5 text-[#0B2A5B]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900">{event.title}</span>
                          <span className="text-sm text-gray-500">
                            {formatDateTime(event.createdAt)}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-1">{event.description}</p>
                        {event.nextStep && (
                          <p className="text-sm text-blue-600">
                            <span className="font-medium">Próximo passo:</span> {event.nextStep}
                          </p>
                        )}
                        <p className="text-xs text-gray-500 mt-2">— {event.userName}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
                </>
              ) : (
                <EmptyState
                  icon={History}
                  title="Nenhum evento"
                  description="O histórico de atendimentos será exibido aqui."
                  action={
                    <Button
                      variant="primary"
                      size="sm"
                      iconLeft={<Plus className="size-4" />}
                      onClick={() => setIsAttendanceModalOpen(true)}
                    >
                      Registrar Atendimento
                    </Button>
                  }
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </Tabs>

      <Modal
        isOpen={isNewTaskModalOpen}
        onClose={() => setIsNewTaskModalOpen(false)}
        title="Nova Tarefa"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setIsNewTaskModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="primary" onClick={() => setIsNewTaskModalOpen(false)}>
              Criar
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input label="Título" placeholder="Título da tarefa" required />
          <Textarea label="Descrição" placeholder="Descrição..." rows={3} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Prioridade"
              options={[
                { value: 'low', label: 'Baixa' },
                { value: 'medium', label: 'Média' },
                { value: 'high', label: 'Alta' },
                { value: 'urgent', label: 'Urgente' },
              ]}
              placeholder="Selecione"
            />
            <Select
              label="Responsável"
              options={[
                { value: 'user-2', label: 'Dr. Carlos Eduardo Santos' },
                { value: 'user-3', label: 'Ana Paula Rodrigues' },
              ]}
              placeholder="Selecione"
            />
            <DatePicker label="Data de vencimento" />
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isNewDeadlineModalOpen}
        onClose={() => setIsNewDeadlineModalOpen(false)}
        title="Novo Prazo"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setIsNewDeadlineModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="primary" onClick={() => setIsNewDeadlineModalOpen(false)}>
              Adicionar
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input label="Título" placeholder="Título do prazo" required />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Tipo"
              options={[
                { value: 'procedural', label: 'Procedimental' },
                { value: 'internal', label: 'Interno' },
                { value: 'hearing', label: 'Audiência' },
              ]}
              placeholder="Selecione"
            />
            <Select
              label="Prioridade"
              options={[
                { value: 'low', label: 'Baixa' },
                { value: 'medium', label: 'Média' },
                { value: 'high', label: 'Alta' },
                { value: 'urgent', label: 'Urgente' },
              ]}
              placeholder="Selecione"
            />
            <DatePicker label="Data" required />
            <Input label="Horário" type="time" placeholder="09:00" />
            <Input label="Local" placeholder="Local do evento" className="sm:col-span-2" />
          </div>
          <Textarea label="Observações" placeholder="Observações..." rows={2} />
        </div>
      </Modal>

      <Modal
        isOpen={isAttendanceModalOpen}
        onClose={() => setIsAttendanceModalOpen(false)}
        title="Registrar Atendimento"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setIsAttendanceModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="primary" onClick={() => setIsAttendanceModalOpen(false)}>
              Registrar
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Select
            label="Tipo"
            options={ATTENDANCE_TYPE_OPTIONS}
            placeholder="Selecione o tipo"
          />
          <Textarea label="Descrição" placeholder="Descreva o atendimento..." rows={4} />
          <Input label="Próximo passo" placeholder="Próxima ação a ser realizada" />
          <DatePicker label="Data" />
        </div>
      </Modal>
    </motion.div>
  );
}
