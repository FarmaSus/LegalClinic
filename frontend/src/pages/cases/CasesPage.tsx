import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Briefcase,
  FileEdit,
  FileCheck,
  Archive,
  Plus,
} from 'lucide-react';
import {
  Button,
  SearchInput,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  Avatar,
  Badge,
  Modal,
  Input,
  Select,
  Textarea,
  Stat,
} from '@/components/ui';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatDate } from '@/utils/formatters';
import type { Case } from '@/types';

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

const ITEMS_PER_PAGE = 5;

const mockCases: Case[] = [
  {
    id: 'case-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    area: 'civil',
    serviceType: 'Ação de Despejo',
    title: 'Despejo por Falta de Pagamento',
    description: 'Ação de despejo por falta de pagamento de aluguel.',
    opposingParty: 'João da Silva',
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
    id: 'case-2',
    clientId: 'client-2',
    clientName: 'Juliana Mendes Ferreira',
    area: 'family',
    serviceType: 'Divórcio Consensual',
    title: 'Divórcio Consensual - Juliana e Ex-Cônjuge',
    description: 'Divórcio consensual com partilha de bens.',
    opposingParty: 'Rafael Mendes Ferreira',
    status: 'documentation',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['divórcio', 'partilha'],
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
    description: 'Reclamação trabalhista por não pagamento de horas extras.',
    opposingParty: 'Tech Solutions Ltda',
    status: 'filed',
    processNumber: '0001234-56.2025.5.02.0051',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['trabalhista', 'horas extras'],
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
    description: 'Ação de indenização por produto defeituoso.',
    opposingParty: 'MegaStore Comércio S.A.',
    status: 'triage',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['consumidor', 'indenização'],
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
    description: 'Revisão de benefício de aposentadoria por idade.',
    status: 'awaiting_court',
    processNumber: '9876543-21.2024.8.21.7000',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['previdenciário', 'aposentadoria'],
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
    description: 'Revisão de valor de pensão alimentícia.',
    opposingParty: 'Ex-cônjuge',
    status: 'elaboration',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['alimentos', 'revisão'],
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
    description: 'Assessoria na compra de imóvel residencial.',
    status: 'review',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['imobiliário', 'compra'],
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
    description: 'Cobrança de valores referentes a contrato.',
    opposingParty: 'Construtora Alpha S.A.',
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
    clientId: 'client-3',
    clientName: 'Pedro Henrique Lima',
    area: 'corporate',
    serviceType: 'Sociedade',
    title: 'Dissolução de Sociedade - Conflito entre Sócios',
    description: 'Processo de dissolução de sociedade.',
    opposingParty: 'José Carlos',
    status: 'awaiting_client',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['sociedade', 'dissolução'],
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
    description: 'Reclamação trabalhista por rescisão indireta.',
    opposingParty: 'Clínica Saúde Ltda',
    status: 'elaboration',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    assistantId: 'user-3',
    assistantName: 'Ana Paula Rodrigues',
    tags: ['trabalhista', 'rescisão'],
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
    description: 'Ação de indenização por negativação indevida.',
    opposingParty: 'Banco Nacional S.A.',
    status: 'archived',
    processNumber: '1111111-11.2023.8.26.0100',
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['consumidor', 'indenização'],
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
    lawyerId: 'user-2',
    lawyerName: 'Dr. Carlos Eduardo Santos',
    tags: ['guarda', 'família'],
    startDate: '2025-10-15',
    filingDate: '2025-11-20',
    createdAt: '2025-10-10T14:00:00Z',
    updatedAt: '2026-02-23T16:30:00Z',
  },
];

const AREA_OPTIONS = [
  { value: '', label: 'Todas as áreas' },
  ...Object.entries(CASE_AREA_MAP).map(([value, label]) => ({ value, label })),
];

const STATUS_OPTIONS = [
  { value: '', label: 'Todos os status' },
  ...Object.entries(CASE_STATUS_MAP).map(([value, { label }]) => ({ value, label })),
];

const CLIENT_OPTIONS = [
  { value: '', label: 'Selecione o cliente' },
  { value: 'client-1', label: 'Roberto Almeida Costa' },
  { value: 'client-2', label: 'Juliana Mendes Ferreira' },
  { value: 'client-3', label: 'Pedro Henrique Lima' },
  { value: 'client-4', label: 'Fernanda Souza Silva' },
  { value: 'client-5', label: 'Marcos Vinícius Pereira' },
  { value: 'client-6', label: 'Camila Ribeiro Oliveira' },
  { value: 'client-7', label: 'Ricardo Gomes Martins' },
  { value: 'client-8', label: 'Patrícia Santos Nascimento' },
];

const LAWYER_OPTIONS = [
  { value: 'user-2', label: 'Dr. Carlos Eduardo Santos' },
  { value: 'user-1', label: 'Maria Fernanda Oliveira' },
];

function getNextDeadline(c: Case): string | null {
  if (c.hearingDate) return c.hearingDate;
  if (c.filingDate && !c.processNumber) return c.filingDate;
  return null;
}

export function CasesPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [areaFilter, setAreaFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isNewCaseModalOpen, setIsNewCaseModalOpen] = useState(false);

  const filteredCases = useMemo(() => {
    return mockCases.filter((c) => {
      const matchesSearch =
        !searchQuery.trim() ||
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (c.processNumber ?? '').includes(searchQuery);
      const matchesArea = !areaFilter || c.area === areaFilter;
      const matchesStatus = !statusFilter || c.status === statusFilter;
      return matchesSearch && matchesArea && matchesStatus;
    });
  }, [searchQuery, areaFilter, statusFilter]);

  const stats = useMemo(() => {
    const active = mockCases.filter(
      (c) =>
        !['closed', 'archived'].includes(c.status)
    ).length;
    const elaboration = mockCases.filter((c) => c.status === 'elaboration').length;
    const filed = mockCases.filter((c) => c.status === 'filed').length;
    const closed = mockCases.filter((c) =>
      ['closed', 'archived'].includes(c.status)
    ).length;
    return { active, elaboration, filed, closed };
  }, []);

  const totalPages = Math.max(1, Math.ceil(filteredCases.length / ITEMS_PER_PAGE));
  const paginatedCases = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredCases.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredCases, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const handleNewCaseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsNewCaseModalOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-900">Casos</h1>
          <Badge variant="info" size="md">
            {filteredCases.length} {filteredCases.length === 1 ? 'caso' : 'casos'}
          </Badge>
        </div>
        <Button
          variant="primary"
          iconLeft={<Plus className="size-4" />}
          onClick={() => setIsNewCaseModalOpen(true)}
        >
          Novo Caso
        </Button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Stat icon={Briefcase} label="Ativos" value={stats.active} />
        <Stat icon={FileEdit} label="Em Elaboração" value={stats.elaboration} />
        <Stat icon={FileCheck} label="Protocolados" value={stats.filed} />
        <Stat icon={Archive} label="Encerrados" value={stats.closed} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <SearchInput
          placeholder="Buscar por título, cliente ou nº processo..."
          onChange={setSearchQuery}
          className="flex-1 max-w-md"
        />
        <Select
          options={AREA_OPTIONS}
          value={areaFilter}
          onChange={(e) => {
            setAreaFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full sm:w-48"
          selectClassName="border-gray-200"
        />
        <Select
          options={STATUS_OPTIONS}
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full sm:w-48"
          selectClassName="border-gray-200"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-xl border border-gray-200/80 bg-white shadow-sm overflow-hidden"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableCell header>Caso</TableCell>
              <TableCell header>Cliente</TableCell>
              <TableCell header>Status</TableCell>
              <TableCell header>Responsável</TableCell>
              <TableCell header>Nº Processo</TableCell>
              <TableCell header>Próximo Prazo</TableCell>
              <TableCell header>Atualizado</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedCases.map((c) => (
              <TableRow
                key={c.id}
                onClick={() => navigate(`/cases/${c.id}`)}
              >
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-gray-900">{c.title}</span>
                    <Badge variant="default" size="sm" className="w-fit">
                      {CASE_AREA_MAP[c.area] ?? c.area}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-gray-600">
                  {c.clientName}
                </TableCell>
                <TableCell>
                  <StatusBadge status={c.status} statusMap={CASE_STATUS_MAP} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar name={c.lawyerName} size="sm" />
                    <span className="text-gray-900 text-sm">{c.lawyerName}</span>
                  </div>
                </TableCell>
                <TableCell className="text-gray-600 font-mono text-xs">
                  {c.processNumber ?? '—'}
                </TableCell>
                <TableCell className="text-gray-600">
                  {getNextDeadline(c) ? formatDate(getNextDeadline(c)!) : '—'}
                </TableCell>
                <TableCell className="text-gray-500 text-sm">
                  {formatDate(c.updatedAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </motion.div>

      <Modal
        isOpen={isNewCaseModalOpen}
        onClose={() => setIsNewCaseModalOpen(false)}
        title="Novo Caso"
        size="xl"
        footer={
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setIsNewCaseModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button variant="primary" type="submit" form="new-case-form">
              Criar Caso
            </Button>
          </div>
        }
      >
        <form
          id="new-case-form"
          onSubmit={handleNewCaseSubmit}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Cliente"
              options={CLIENT_OPTIONS}
              placeholder="Selecione o cliente"
              required
            />
            <Select
              label="Área"
              options={Object.entries(CASE_AREA_MAP).map(([value, label]) => ({
                value,
                label,
              }))}
              placeholder="Selecione a área"
              required
            />
            <Input
              label="Tipo de serviço"
              placeholder="Ex: Ação de Despejo"
              required
            />
            <Input
              label="Título"
              placeholder="Título do caso"
              required
            />
          </div>
          <Textarea
            label="Descrição"
            placeholder="Descreva o caso..."
            rows={3}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Parte contrária"
              placeholder="Nome da parte contrária"
            />
            <Select
              label="Advogado responsável"
              options={LAWYER_OPTIONS}
              placeholder="Selecione"
              required
            />
          </div>
          <Input
            label="Tags"
            placeholder="Ex: despejo, aluguel (separadas por vírgula)"
          />
        </form>
      </Modal>
    </motion.div>
  );
}
