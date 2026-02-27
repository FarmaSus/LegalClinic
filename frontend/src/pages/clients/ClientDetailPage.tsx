import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Phone,
  Mail,
  FileText,
  Briefcase,
  MessageSquare,
  FileStack,
  DollarSign,
  PhoneCall,
  Calendar,
  MessageCircle,
  Mail as MailIcon,
  FilePlus,
  Plus,
} from 'lucide-react';
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  Avatar,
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
} from '@/components/ui';
import {
  formatCPF,
  formatPhone,
  formatCurrency,
  formatDate,
  formatDateTime,
} from '@/utils/formatters';
import type { Client, Case, TimelineEvent, Document, Contract, Invoice } from '@/types';

const CASE_STATUS_MAP: Record<string, { label: string; className: string }> = {
  triage: { label: 'Triagem', className: 'bg-blue-50 text-blue-600' },
  documentation: { label: 'Documentação', className: 'bg-blue-50 text-blue-600' },
  elaboration: { label: 'Elaboração', className: 'bg-amber-50 text-amber-600' },
  review: { label: 'Revisão', className: 'bg-amber-50 text-amber-700' },
  filed: { label: 'Protocolado', className: 'bg-amber-50 text-amber-700' },
  in_progress: { label: 'Em Andamento', className: 'bg-[#0B2A5B]/10 text-[#0B2A5B]' },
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
  criminal: 'Criminal',
  tax: 'Tributário',
  consumer: 'Consumidor',
  real_estate: 'Imobiliário',
  corporate: 'Empresarial',
  other: 'Outro',
};

const TIMELINE_TYPE_MAP: Record<string, { label: string; icon: typeof PhoneCall }> = {
  call: { label: 'Ligação', icon: PhoneCall },
  meeting: { label: 'Reunião', icon: Calendar },
  whatsapp: { label: 'WhatsApp', icon: MessageCircle },
  email: { label: 'E-mail', icon: MailIcon },
  note: { label: 'Nota', icon: FileText },
  status_change: { label: 'Status', icon: FileText },
  document: { label: 'Documento', icon: FileStack },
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

const INVOICE_STATUS_MAP: Record<string, { label: string; className: string }> = {
  pending: { label: 'Pendente', className: 'bg-amber-50 text-amber-600' },
  paid: { label: 'Pago', className: 'bg-emerald-50 text-emerald-600' },
  overdue: { label: 'Vencido', className: 'bg-red-50 text-red-600' },
  renegotiated: { label: 'Renegociado', className: 'bg-blue-50 text-blue-600' },
};

const PAYMENT_METHOD_MAP: Record<string, string> = {
  pix: 'PIX',
  card: 'Cartão',
  boleto: 'Boleto',
  transfer: 'Transferência',
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const mockClient: Client = {
  id: 'client-1',
  name: 'Roberto Almeida Costa',
  cpf: '12345678900',
  rg: '123456789',
  birthDate: '1985-03-15',
  maritalStatus: 'Casado',
  phone: '1134567890',
  whatsapp: '11991234567',
  email: 'roberto.costa@email.com',
  address: {
    street: 'Rua das Flores',
    number: '123',
    complement: 'Apto 45',
    neighborhood: 'Centro',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '01310-100',
  },
  profession: 'Engenheiro Civil',
  income: 8500,
  leadSource: 'Indicação',
  notes: 'Cliente preferencial, sempre pontual nos pagamentos.',
  createdAt: '2025-01-05T14:30:00Z',
  updatedAt: '2026-02-15T09:20:00Z',
};

const mockCases: Case[] = [
  {
    id: 'case-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    area: 'civil',
    serviceType: 'Ação de Despejo',
    title: 'Despejo por Falta de Pagamento',
    description: 'Ação de despejo por falta de pagamento de aluguel.',
    status: 'in_progress',
    processNumber: '1234567-89.2025.8.26.0100',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['despejo', 'aluguel'],
    startDate: '2025-06-15',
    filingDate: '2025-07-20',
    createdAt: '2025-06-10T10:00:00Z',
    updatedAt: '2026-02-20T14:30:00Z',
  },
  {
    id: 'case-8',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    area: 'civil',
    serviceType: 'Cobrança',
    title: 'Ação de Cobrança - Contrato de Prestação de Serviços',
    description: 'Cobrança de valores referentes a contrato.',
    status: 'closed',
    processNumber: '5555555-55.2024.8.26.0100',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['cobrança', 'contrato'],
    startDate: '2024-03-10',
    filingDate: '2024-04-20',
    closingDate: '2025-11-30',
    createdAt: '2024-03-05T10:00:00Z',
    updatedAt: '2025-11-30T16:00:00Z',
  },
  {
    id: 'case-9',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    area: 'corporate',
    serviceType: 'Sociedade',
    title: 'Dissolução de Sociedade - Conflito entre Sócios',
    description: 'Processo de dissolução de sociedade.',
    status: 'awaiting_client',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['sociedade', 'dissolução'],
    startDate: '2025-08-01',
    createdAt: '2025-07-25T14:00:00Z',
    updatedAt: '2026-02-22T11:45:00Z',
  },
];

const mockTimelineEvents: TimelineEvent[] = [
  {
    id: 'event-1',
    clientId: 'client-1',
    caseId: 'case-1',
    type: 'call',
    title: 'Ligação com cliente',
    description: 'Cliente confirmou que inquilino continua inadimplente. Autorizou prosseguimento com ação.',
    nextStep: 'Aguardar citação do réu.',
    userId: 'user-2',
    userName: 'Dr. Carlos Eduardo Santos',
    attachments: [],
    createdAt: '2026-02-20T14:30:00Z',
  },
  {
    id: 'event-2',
    clientId: 'client-1',
    caseId: 'case-8',
    type: 'status_change',
    title: 'Caso encerrado',
    description: 'Ação de cobrança encerrada com sucesso. Cliente recebeu valor integral.',
    userId: 'user-2',
    userName: 'Dr. Carlos Eduardo Santos',
    attachments: [],
    createdAt: '2025-11-30T16:00:00Z',
  },
  {
    id: 'event-3',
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
    id: 'event-4',
    clientId: 'client-1',
    type: 'call',
    title: 'Ligação de cobrança',
    description: 'Contato sobre parcelas em atraso. Cliente prometeu regularizar até o fim do mês.',
    nextStep: 'Acompanhar pagamento.',
    userId: 'user-1',
    userName: 'Maria Fernanda Oliveira',
    attachments: [],
    createdAt: '2026-02-26T09:00:00Z',
  },
  {
    id: 'event-5',
    clientId: 'client-1',
    caseId: 'case-9',
    type: 'meeting',
    title: 'Reunião de acompanhamento',
    description: 'Reunião para discutir documentação da sociedade. Cliente trouxe balanço patrimonial.',
    nextStep: 'Analisar documentos e elaborar minuta.',
    userId: 'user-2',
    userName: 'Dr. Carlos Eduardo Santos',
    attachments: [],
    createdAt: '2026-02-15T11:00:00Z',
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
    id: 'doc-4',
    name: 'Comprovante de Pagamento - Parcela 1',
    type: 'image/jpeg',
    category: 'receipt',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    version: 1,
    fileUrl: '/documents/comprovante-roberto-p1.jpg',
    fileSize: 85000,
    uploadedById: 'user-1',
    uploadedByName: 'Maria Fernanda Oliveira',
    createdAt: '2025-07-25T16:00:00Z',
    updatedAt: '2025-07-25T16:00:00Z',
  },
  {
    id: 'doc-5',
    name: 'Decisão - Ação de Cobrança',
    type: 'application/pdf',
    category: 'decision',
    caseId: 'case-8',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    version: 1,
    fileUrl: '/documents/decisao-cobranca.pdf',
    fileSize: 320000,
    uploadedById: 'user-2',
    uploadedByName: 'Dr. Carlos Eduardo Santos',
    createdAt: '2025-10-15T10:00:00Z',
    updatedAt: '2025-10-15T10:00:00Z',
  },
  {
    id: 'doc-6',
    name: 'RG e CPF - Roberto Costa',
    type: 'application/pdf',
    category: 'proof',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    version: 1,
    fileUrl: '/documents/docs-roberto.pdf',
    fileSize: 150000,
    uploadedById: 'user-3',
    uploadedByName: 'Ana Paula Rodrigues',
    createdAt: '2025-06-05T11:00:00Z',
    updatedAt: '2025-06-05T11:00:00Z',
  },
];

const mockContract: Contract = {
  id: 'contract-1',
  clientId: 'client-1',
  clientName: 'Roberto Almeida Costa',
  caseId: 'case-1',
  caseName: 'Despejo por Falta de Pagamento',
  type: 'fixed',
  status: 'signed',
  totalValue: 8000,
  downPayment: 2000,
  installments: 6,
  lateFee: 2,
  interestRate: 1,
  signedAt: '2025-06-10T14:00:00Z',
  createdAt: '2025-06-05T10:00:00Z',
  updatedAt: '2025-06-10T14:00:00Z',
};

const mockInvoices: Invoice[] = [
  {
    id: 'invoice-1',
    contractId: 'contract-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    installmentNumber: 1,
    totalInstallments: 6,
    amount: 1000,
    dueDate: '2025-07-10',
    status: 'paid',
    paidAt: '2025-07-09T10:00:00Z',
    paymentMethod: 'pix',
    createdAt: '2025-06-10T14:00:00Z',
  },
  {
    id: 'invoice-2',
    contractId: 'contract-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    installmentNumber: 2,
    totalInstallments: 6,
    amount: 1000,
    dueDate: '2025-08-10',
    status: 'paid',
    paidAt: '2025-08-08T14:00:00Z',
    paymentMethod: 'transfer',
    createdAt: '2025-06-10T14:00:00Z',
  },
  {
    id: 'invoice-3',
    contractId: 'contract-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    installmentNumber: 3,
    totalInstallments: 6,
    amount: 1000,
    dueDate: '2025-09-10',
    status: 'paid',
    paidAt: '2025-09-10T09:00:00Z',
    paymentMethod: 'pix',
    createdAt: '2025-06-10T14:00:00Z',
  },
  {
    id: 'invoice-4',
    contractId: 'contract-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    installmentNumber: 4,
    totalInstallments: 6,
    amount: 1000,
    dueDate: '2025-10-10',
    status: 'paid',
    paidAt: '2025-10-12T11:00:00Z',
    paymentMethod: 'boleto',
    createdAt: '2025-06-10T14:00:00Z',
  },
  {
    id: 'invoice-5',
    contractId: 'contract-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    installmentNumber: 5,
    totalInstallments: 6,
    amount: 1000,
    dueDate: '2025-11-10',
    status: 'overdue',
    createdAt: '2025-06-10T14:00:00Z',
  },
  {
    id: 'invoice-6',
    contractId: 'contract-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    installmentNumber: 6,
    totalInstallments: 6,
    amount: 1000,
    dueDate: '2025-12-10',
    status: 'overdue',
    createdAt: '2025-06-10T14:00:00Z',
  },
];

const TABS = [
  { id: 'info', label: 'Informações', icon: FileText },
  { id: 'cases', label: 'Casos', icon: Briefcase },
  { id: 'services', label: 'Atendimentos', icon: MessageSquare },
  { id: 'documents', label: 'Documentos', icon: FileStack },
  { id: 'financial', label: 'Financeiro', icon: DollarSign },
];

const ATTENDANCE_TYPE_OPTIONS = [
  { value: 'call', label: 'Ligação' },
  { value: 'meeting', label: 'Reunião' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'email', label: 'E-mail' },
  { value: 'note', label: 'Nota' },
];

const SUPPORTED_CLIENT_IDS = ['client-1', 'client-2', 'client-3', 'client-4', 'client-5', 'client-6', 'client-7', 'client-8'];

export function ClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('info');
  const [isNewAttendanceModalOpen, setIsNewAttendanceModalOpen] = useState(false);

  const client = id && SUPPORTED_CLIENT_IDS.includes(id) ? mockClient : null;

  if (!id || !client) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-gray-500">Cliente não encontrado.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <Link
        to="/clients"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-[#1E63D6] transition-colors font-medium"
      >
        <ArrowLeft className="size-4" />
        Voltar
      </Link>

      <Card padding="lg" className="border-l-4 border-l-[#1E63D6]">
        <div className="flex flex-col lg:flex-row gap-6">
          <Avatar name={client.name} size="lg" className="size-16 sm:size-20 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{client.name}</h1>
              <Badge variant="success" size="sm">Ativo</Badge>
              <Badge variant="info" size="sm">Cliente desde {formatDate(client.createdAt)}</Badge>
            </div>
            <div className="flex flex-wrap gap-4 text-gray-600 text-sm">
              <span className="flex items-center gap-1.5">
                <span className="font-medium text-gray-900">CPF:</span>
                {formatCPF(client.cpf)}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="size-4 text-gray-500" />
                {formatPhone(client.phone)}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="size-4 text-gray-500" />
                {client.email}
              </span>
            </div>
          </div>
        </div>
      </Card>

      <Tabs
        tabs={TABS}
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      >
        <AnimatePresence mode="wait">
          {activeTab === 'info' && (
            <motion.div
              key="info"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              <Card>
                <CardHeader title="Dados Pessoais" />
                <CardBody className="space-y-3">
                  <InfoRow label="Nome" value={client.name} />
                  <InfoRow label="CPF" value={formatCPF(client.cpf)} />
                  <InfoRow label="RG" value={client.rg ?? '—'} />
                  <InfoRow label="Data de nascimento" value={client.birthDate ? formatDate(client.birthDate) : '—'} />
                  <InfoRow label="Estado civil" value={client.maritalStatus ?? '—'} />
                </CardBody>
              </Card>
              <Card>
                <CardHeader title="Contato" />
                <CardBody className="space-y-3">
                  <InfoRow label="Telefone" value={formatPhone(client.phone)} />
                  <InfoRow label="WhatsApp" value={client.whatsapp ? formatPhone(client.whatsapp) : '—'} />
                  <InfoRow label="E-mail" value={client.email} />
                </CardBody>
              </Card>
              <Card className="lg:col-span-2">
                <CardHeader title="Endereço" />
                <CardBody className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <InfoRow label="CEP" value={client.address.zipCode} />
                    <InfoRow label="Rua" value={client.address.street} />
                    <InfoRow label="Número" value={client.address.number} />
                    <InfoRow label="Complemento" value={client.address.complement ?? '—'} />
                    <InfoRow label="Bairro" value={client.address.neighborhood} />
                    <InfoRow label="Cidade" value={client.address.city} />
                    <InfoRow label="Estado" value={client.address.state} />
                  </div>
                </CardBody>
              </Card>
              <Card className="lg:col-span-2">
                <CardHeader title="Outras Informações" />
                <CardBody className="space-y-3">
                  <InfoRow label="Profissão" value={client.profession ?? '—'} />
                  <InfoRow label="Renda" value={client.income ? formatCurrency(client.income) : '—'} />
                  <InfoRow label="Origem do lead" value={client.leadSource ?? '—'} />
                  <InfoRow label="Observações" value={client.notes ?? '—'} />
                </CardBody>
              </Card>
            </motion.div>
          )}

          {activeTab === 'cases' && (
            <motion.div
              key="cases"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <Card padding="none">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableCell header>Caso</TableCell>
                      <TableCell header>Área</TableCell>
                      <TableCell header>Status</TableCell>
                      <TableCell header>Advogado</TableCell>
                      <TableCell header>Data</TableCell>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockCases.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.title}</TableCell>
                        <TableCell>{CASE_AREA_MAP[c.area] ?? c.area}</TableCell>
                        <TableCell>
                          <StatusBadge status={c.status} statusMap={CASE_STATUS_MAP} />
                        </TableCell>
                        <TableCell>{c.lawyerName}</TableCell>
                        <TableCell>{formatDate(c.startDate)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </motion.div>
          )}

          {activeTab === 'services' && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex justify-end">
                <Button
                  variant="primary"
                  iconLeft={<Plus className="size-4" />}
                  onClick={() => setIsNewAttendanceModalOpen(true)}
                >
                  Novo Atendimento
                </Button>
              </div>
              <div className="relative pl-6 border-l-2 border-gray-200 space-y-6">
                {mockTimelineEvents.map((event) => {
                  const typeConfig = TIMELINE_TYPE_MAP[event.type];
                  const Icon = typeConfig?.icon ?? FileText;
                  return (
                    <div key={event.id} className="relative -left-6 flex gap-4">
                      <div className="shrink-0 size-10 rounded-full bg-[#0B2A5B]/10 flex items-center justify-center">
                        <Icon className="size-5 text-[#0B2A5B]" />
                      </div>
                      <div className="flex-1 min-w-0 pb-6">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900">{event.title}</span>
                          <span className="text-sm text-gray-500">{formatDateTime(event.createdAt)}</span>
                        </div>
                        <p className="text-gray-600 text-sm mb-1">{event.description}</p>
                        {event.nextStep && (
                          <p className="text-sm text-blue-600">
                            <span className="font-medium">Próximo passo:</span> {event.nextStep}
                          </p>
                        )}
                        <p className="text-xs text-gray-500 mt-2">— {event.userName}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'documents' && (
            <motion.div
              key="documents"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex justify-end">
                <Button
                  variant="primary"
                  iconLeft={<FilePlus className="size-4" />}
                >
                  Upload Documento
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockDocuments.map((doc) => (
                  <Card key={doc.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardBody className="flex flex-col gap-2">
                      <div className="flex items-start gap-3">
                        <div className="shrink-0 size-10 rounded-lg bg-gray-50 flex items-center justify-center">
                          <FileStack className="size-5 text-gray-500" />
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
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'financial' && (
            <motion.div
              key="financial"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <Card className="bg-gradient-to-br from-[#0B2A5B]/5 to-[#1E63D6]/5 border-[#0B2A5B]/20">
                <CardHeader title="Resumo do Contrato" />
                <CardBody>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Valor total</p>
                      <p className="text-xl font-bold text-gray-900">{formatCurrency(mockContract.totalValue)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Entrada</p>
                      <p className="text-xl font-bold text-gray-900">{formatCurrency(mockContract.downPayment)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Parcelas</p>
                      <p className="text-xl font-bold text-gray-900">{mockContract.installments}x</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Status</p>
                      <Badge variant="success" size="md">Assinado</Badge>
                    </div>
                  </div>
                </CardBody>
              </Card>
              <Card padding="none">
                <CardHeader title="Faturas" />
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableCell header>Parcela</TableCell>
                      <TableCell header>Valor</TableCell>
                      <TableCell header>Vencimento</TableCell>
                      <TableCell header>Status</TableCell>
                      <TableCell header>Forma de pagamento</TableCell>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockInvoices.map((inv) => (
                      <TableRow key={inv.id}>
                        <TableCell>
                          {inv.installmentNumber}/{inv.totalInstallments}
                        </TableCell>
                        <TableCell className="font-medium">{formatCurrency(inv.amount)}</TableCell>
                        <TableCell>{formatDate(inv.dueDate)}</TableCell>
                        <TableCell>
                          <StatusBadge status={inv.status} statusMap={INVOICE_STATUS_MAP} />
                        </TableCell>
                        <TableCell>
                          {inv.paymentMethod ? PAYMENT_METHOD_MAP[inv.paymentMethod] : '—'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </Tabs>

      <Modal
        isOpen={isNewAttendanceModalOpen}
        onClose={() => setIsNewAttendanceModalOpen(false)}
        title="Novo Atendimento"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setIsNewAttendanceModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="primary" onClick={() => setIsNewAttendanceModalOpen(false)}>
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

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p className="text-sm text-gray-900">{value}</p>
    </div>
  );
}
