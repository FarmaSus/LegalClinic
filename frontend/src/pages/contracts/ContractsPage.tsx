import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileSignature,
  FileCheck,
  FileEdit,
  DollarSign,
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
  Badge,
  Modal,
  Input,
  Select,
  Textarea,
  Stat,
} from '@/components/ui';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatCurrency, formatDate } from '@/utils/formatters';
import type { Contract } from '@/types';

const CONTRACT_TYPE_MAP: Record<string, { label: string; className: string }> = {
  fixed: { label: 'Honorários Fixos', className: 'bg-blue-50 text-blue-600' },
  success: { label: 'Êxito', className: 'bg-amber-50 text-amber-700' },
  package: { label: 'Pacote', className: 'bg-blue-50 text-[#1E63D6]' },
  hourly: { label: 'Por Hora', className: 'bg-blue-900/10 text-[#0B2A5B]' },
};

const CONTRACT_STATUS_MAP: Record<string, { label: string; className: string }> =
  {
    draft: { label: 'Rascunho', className: 'bg-gray-100 text-gray-500' },
    sent: { label: 'Enviado', className: 'bg-amber-50 text-amber-600' },
    signed: { label: 'Assinado', className: 'bg-emerald-50 text-emerald-600' },
    cancelled: { label: 'Cancelado', className: 'bg-red-50 text-red-600' },
  };

const MOCK_CONTRACTS: Contract[] = [
  {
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
  },
  {
    id: 'contract-2',
    clientId: 'client-2',
    clientName: 'Juliana Mendes Ferreira',
    caseId: 'case-2',
    caseName: 'Divórcio Consensual - Juliana e Ex-Cônjuge',
    type: 'package',
    status: 'signed',
    totalValue: 3500,
    downPayment: 1500,
    installments: 2,
    signedAt: '2025-09-01T11:00:00Z',
    createdAt: '2025-08-28T14:00:00Z',
    updatedAt: '2025-09-01T11:00:00Z',
  },
  {
    id: 'contract-3',
    clientId: 'client-3',
    clientName: 'Pedro Henrique Lima',
    caseId: 'case-3',
    caseName: 'Reclamação - Horas Extras e Verbas Rescisórias',
    type: 'success',
    status: 'signed',
    totalValue: 15000,
    downPayment: 3000,
    installments: 4,
    signedAt: '2025-04-08T16:00:00Z',
    createdAt: '2025-04-05T09:00:00Z',
    updatedAt: '2025-04-08T16:00:00Z',
  },
  {
    id: 'contract-4',
    clientId: 'client-4',
    clientName: 'Fernanda Souza Silva',
    caseId: 'case-4',
    caseName: 'Indenização por Produto Defeituoso',
    type: 'fixed',
    status: 'draft',
    totalValue: 5000,
    downPayment: 1500,
    installments: 4,
    lateFee: 2,
    interestRate: 1,
    createdAt: '2026-02-15T10:00:00Z',
    updatedAt: '2026-02-20T14:00:00Z',
  },
  {
    id: 'contract-5',
    clientId: 'client-5',
    clientName: 'Marcos Vinícius Pereira',
    caseId: 'case-5',
    caseName: 'Aposentadoria por Idade - Revisão',
    type: 'success',
    status: 'signed',
    totalValue: 6000,
    downPayment: 1500,
    installments: 3,
    signedAt: '2024-11-18T10:00:00Z',
    createdAt: '2024-11-15T14:00:00Z',
    updatedAt: '2024-11-18T10:00:00Z',
  },
  {
    id: 'contract-6',
    clientId: 'client-6',
    clientName: 'Camila Ribeiro Oliveira',
    caseId: 'case-6',
    caseName: 'Revisão de Pensão Alimentícia',
    type: 'hourly',
    status: 'sent',
    totalValue: 3000,
    downPayment: 1000,
    installments: 2,
    lateFee: 2,
    interestRate: 1,
    createdAt: '2026-01-10T09:00:00Z',
    updatedAt: '2026-02-01T11:00:00Z',
  },
  {
    id: 'contract-7',
    clientId: 'client-7',
    clientName: 'Ricardo Gomes Martins',
    caseId: 'case-7',
    caseName: 'Contrato de Compra e Venda Imobiliária',
    type: 'fixed',
    status: 'signed',
    totalValue: 50000,
    downPayment: 15000,
    installments: 10,
    lateFee: 2,
    interestRate: 1,
    signedAt: '2026-02-15T16:00:00Z',
    createdAt: '2026-02-10T10:00:00Z',
    updatedAt: '2026-02-15T16:00:00Z',
  },
  {
    id: 'contract-8',
    clientId: 'client-8',
    clientName: 'Patrícia Santos Nascimento',
    caseId: 'case-10',
    caseName: 'Reclamação - Rescisão Indireta',
    type: 'success',
    status: 'cancelled',
    totalValue: 8000,
    downPayment: 2000,
    installments: 4,
    createdAt: '2026-01-18T10:00:00Z',
    updatedAt: '2026-01-22T14:00:00Z',
  },
];

const TYPE_OPTIONS = [
  { value: '', label: 'Todos os tipos' },
  ...Object.entries(CONTRACT_TYPE_MAP).map(([value, { label }]) => ({
    value,
    label,
  })),
];

const STATUS_OPTIONS = [
  { value: '', label: 'Todos os status' },
  ...Object.entries(CONTRACT_STATUS_MAP).map(([value, { label }]) => ({
    value,
    label,
  })),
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

const CASE_OPTIONS = [
  { value: '', label: 'Selecione o caso' },
  { value: 'case-1', label: 'Despejo por Falta de Pagamento' },
  { value: 'case-2', label: 'Divórcio Consensual - Juliana e Ex-Cônjuge' },
  { value: 'case-3', label: 'Reclamação - Horas Extras e Verbas Rescisórias' },
  { value: 'case-4', label: 'Indenização por Produto Defeituoso' },
  { value: 'case-5', label: 'Aposentadoria por Idade - Revisão' },
  { value: 'case-6', label: 'Revisão de Pensão Alimentícia' },
  { value: 'case-7', label: 'Contrato de Compra e Venda Imobiliária' },
  { value: 'case-10', label: 'Reclamação - Rescisão Indireta' },
];

export function ContractsPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isNewContractModalOpen, setIsNewContractModalOpen] = useState(false);

  const filteredContracts = useMemo(() => {
    return MOCK_CONTRACTS.filter((c) => {
      const matchesSearch =
        !searchQuery.trim() ||
        c.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (c.caseName ?? '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = !typeFilter || c.type === typeFilter;
      const matchesStatus = !statusFilter || c.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [searchQuery, typeFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = MOCK_CONTRACTS.length;
    const signed = MOCK_CONTRACTS.filter((c) => c.status === 'signed').length;
    const drafts = MOCK_CONTRACTS.filter((c) => c.status === 'draft').length;
    const totalValue = MOCK_CONTRACTS.filter(
      (c) => c.status !== 'cancelled'
    ).reduce((sum, c) => sum + c.totalValue, 0);
    return { total, signed, drafts, totalValue };
  }, []);

  const handleNewContractSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsNewContractModalOpen(false);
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
          <h1 className="text-2xl font-bold text-gray-900">Contratos</h1>
          <Badge variant="info" size="md">
            {filteredContracts.length}{' '}
            {filteredContracts.length === 1 ? 'contrato' : 'contratos'}
          </Badge>
        </div>
        <Button
          variant="primary"
          iconLeft={<Plus className="size-4" />}
          onClick={() => setIsNewContractModalOpen(true)}
        >
          Novo Contrato
        </Button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Stat icon={FileSignature} label="Total Contratos" value={stats.total} />
        <Stat
          icon={FileCheck}
          label="Assinados"
          value={stats.signed}
          className="[&_[class*='text-2xl']]:!text-emerald-600"
        />
        <Stat
          icon={FileEdit}
          label="Rascunhos"
          value={stats.drafts}
          className="[&_[class*='text-2xl']]:!text-gray-500"
        />
        <Stat
          icon={DollarSign}
          label="Valor Total"
          value={formatCurrency(stats.totalValue)}
          className="[&_[class*='text-2xl']]:!text-amber-700"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <SearchInput
          placeholder="Buscar por cliente ou caso..."
          onChange={setSearchQuery}
          className="flex-1 max-w-md"
        />
        <Select
          options={TYPE_OPTIONS}
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="w-full sm:w-52"
          selectClassName="border-gray-200"
        />
        <Select
          options={STATUS_OPTIONS}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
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
        <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Cliente</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Caso</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipo</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Valor Total</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Entrada</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Parcelas</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Data</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredContracts.map((c) => (
              <TableRow
                key={c.id}
                onClick={() => navigate(`/contracts/${c.id}`)}
              >
                <TableCell className="font-medium text-gray-900">
                  {c.clientName}
                </TableCell>
                <TableCell className="text-gray-600">
                  {c.caseName ?? '—'}
                </TableCell>
                <TableCell>
                  <StatusBadge
                    status={c.type}
                    statusMap={CONTRACT_TYPE_MAP}
                    fallbackLabel={c.type}
                  />
                </TableCell>
                <TableCell className="font-medium text-amber-700">
                  {formatCurrency(c.totalValue)}
                </TableCell>
                <TableCell className="text-gray-600">
                  {formatCurrency(c.downPayment)}
                </TableCell>
                <TableCell className="text-gray-600">
                  {c.installments}x
                </TableCell>
                <TableCell>
                  <StatusBadge
                    status={c.status}
                    statusMap={CONTRACT_STATUS_MAP}
                    fallbackLabel={c.status}
                  />
                </TableCell>
                <TableCell className="text-gray-500 text-sm">
                  {formatDate(c.updatedAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        </div>
      </motion.div>

      <Modal
        isOpen={isNewContractModalOpen}
        onClose={() => setIsNewContractModalOpen(false)}
        title="Novo Contrato"
        size="xl"
        footer={
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setIsNewContractModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button variant="primary" type="submit" form="new-contract-form">
              Criar Contrato
            </Button>
          </div>
        }
      >
        <form
          id="new-contract-form"
          onSubmit={handleNewContractSubmit}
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
              label="Caso"
              options={CASE_OPTIONS}
              placeholder="Selecione o caso"
            />
            <Select
              label="Tipo de contrato"
              options={Object.entries(CONTRACT_TYPE_MAP).map(([value, { label }]) => ({
                value,
                label,
              }))}
              placeholder="Selecione o tipo"
              required
            />
            <Input
              label="Valor total (R$)"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              placeholder="0,00"
              required
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input
              label="Entrada (R$)"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              placeholder="0,00"
            />
            <Input
              label="Nº de parcelas"
              type="number"
              min="1"
              placeholder="1"
            />
            <Input
              label="Multa (% ao mês)"
              type="number"
              step="0.1"
              min="0"
              placeholder="2"
            />
            <Input
              label="Juros (% ao mês)"
              type="number"
              step="0.1"
              min="0"
              placeholder="1"
            />
          </div>
          <Textarea
            label="Observações"
            placeholder="Observações adicionais sobre o contrato..."
            rows={3}
          />
        </form>
      </Modal>
    </motion.div>
  );
}
