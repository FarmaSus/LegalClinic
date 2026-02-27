import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Calendar,
  Receipt,
  FileText,
  CreditCard,
  Ban,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  Card,
  CardHeader,
  CardBody,
  Badge,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  Tabs,
  Select,
  Button,
} from '@/components/ui';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatCurrency, formatDate } from '@/utils/formatters';
import type { Invoice, PaymentMethod } from '@/types';

const CHART_COLORS = ['#1E63D6', '#D4AF37', '#0B2A5B', '#10B981', '#3B82F6'];

const RECEITA_MENSAL_DATA = [
  { name: 'Set/2025', value: 98500 },
  { name: 'Out/2025', value: 112000 },
  { name: 'Nov/2025', value: 128000 },
  { name: 'Dez/2025', value: 95000 },
  { name: 'Jan/2026', value: 118000 },
  { name: 'Fev/2026', value: 127450 },
];

const RECEITA_POR_AREA_DATA = [
  { name: 'Família', value: 285000 },
  { name: 'Trabalhista', value: 198000 },
  { name: 'Cível', value: 245000 },
  { name: 'Previdenciário', value: 89200 },
  { name: 'Consumidor', value: 76340 },
];

const INVOICE_STATUS_MAP: Record<string, { label: string; className: string }> =
  {
    pending: { label: 'Pendente', className: 'bg-amber-50 text-amber-600' },
    paid: { label: 'Pago', className: 'bg-emerald-50 text-emerald-600' },
    overdue: { label: 'Vencido', className: 'bg-red-50 text-red-600' },
    renegotiated: {
      label: 'Renegociado',
      className: 'bg-blue-50 text-blue-600',
    },
  };

const PAYMENT_METHOD_MAP: Record<PaymentMethod, string> = {
  pix: 'PIX',
  card: 'Cartão',
  boleto: 'Boleto',
  transfer: 'Transferência',
};

interface MockInvoice extends Invoice {
  contractName?: string;
}

interface MockPayment {
  id: string;
  clientName: string;
  amount: number;
  date: string;
  method: PaymentMethod;
  receiptUrl: string;
}

interface MockOverdue {
  id: string;
  clientName: string;
  contractName: string;
  installmentNumber: number;
  totalInstallments: number;
  amount: number;
  dueDate: string;
  daysOverdue: number;
  penalty: number;
}

const MOCK_INVOICES: MockInvoice[] = [
  {
    id: 'inv-1',
    contractId: 'contract-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    contractName: 'Despejo por Falta de Pagamento',
    installmentNumber: 5,
    totalInstallments: 6,
    amount: 1000,
    dueDate: '2025-11-10',
    status: 'overdue',
    createdAt: '2025-06-10T14:00:00Z',
  },
  {
    id: 'inv-2',
    contractId: 'contract-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    contractName: 'Despejo por Falta de Pagamento',
    installmentNumber: 6,
    totalInstallments: 6,
    amount: 1000,
    dueDate: '2025-12-10',
    status: 'overdue',
    createdAt: '2025-06-10T14:00:00Z',
  },
  {
    id: 'inv-3',
    contractId: 'contract-4',
    clientId: 'client-5',
    clientName: 'Marcos Vinícius Pereira',
    contractName: 'Aposentadoria por Idade - Revisão',
    installmentNumber: 3,
    totalInstallments: 3,
    amount: 1500,
    dueDate: '2026-02-18',
    status: 'pending',
    createdAt: '2024-11-18T10:00:00Z',
  },
  {
    id: 'inv-4',
    contractId: 'contract-5',
    clientId: 'client-8',
    clientName: 'Patrícia Santos Nascimento',
    contractName: 'Reclamação - Rescisão Indireta',
    installmentNumber: 1,
    totalInstallments: 4,
    amount: 2000,
    dueDate: '2026-02-20',
    status: 'pending',
    createdAt: '2026-01-20T14:00:00Z',
  },
  {
    id: 'inv-5',
    contractId: 'contract-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    contractName: 'Despejo por Falta de Pagamento',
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
    id: 'inv-6',
    contractId: 'contract-1',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    contractName: 'Despejo por Falta de Pagamento',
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
    id: 'inv-7',
    contractId: 'contract-2',
    clientId: 'client-2',
    clientName: 'Juliana Mendes Ferreira',
    contractName: 'Divórcio Consensual',
    installmentNumber: 1,
    totalInstallments: 2,
    amount: 1000,
    dueDate: '2025-10-01',
    status: 'paid',
    paidAt: '2025-09-30T16:00:00Z',
    paymentMethod: 'pix',
    createdAt: '2025-09-01T11:00:00Z',
  },
  {
    id: 'inv-8',
    contractId: 'contract-2',
    clientId: 'client-2',
    clientName: 'Juliana Mendes Ferreira',
    contractName: 'Divórcio Consensual',
    installmentNumber: 2,
    totalInstallments: 2,
    amount: 1000,
    dueDate: '2025-11-01',
    status: 'paid',
    paidAt: '2025-11-02T10:00:00Z',
    paymentMethod: 'card',
    createdAt: '2025-09-01T11:00:00Z',
  },
  {
    id: 'inv-9',
    contractId: 'contract-7',
    clientId: 'client-7',
    clientName: 'Ricardo Gomes Martins',
    contractName: 'Compra e Venda Imobiliária',
    installmentNumber: 1,
    totalInstallments: 10,
    amount: 3500,
    dueDate: '2026-03-15',
    status: 'pending',
    createdAt: '2026-02-15T16:00:00Z',
  },
  {
    id: 'inv-10',
    contractId: 'contract-7',
    clientId: 'client-7',
    clientName: 'Ricardo Gomes Martins',
    contractName: 'Compra e Venda Imobiliária',
    installmentNumber: 2,
    totalInstallments: 10,
    amount: 3500,
    dueDate: '2026-04-15',
    status: 'pending',
    createdAt: '2026-02-15T16:00:00Z',
  },
  {
    id: 'inv-11',
    contractId: 'contract-3',
    clientId: 'client-3',
    clientName: 'Pedro Henrique Lima',
    contractName: 'Reclamação Trabalhista',
    installmentNumber: 2,
    totalInstallments: 4,
    amount: 3000,
    dueDate: '2025-06-08',
    status: 'paid',
    paidAt: '2025-06-07T14:00:00Z',
    paymentMethod: 'pix',
    createdAt: '2025-04-08T16:00:00Z',
  },
  {
    id: 'inv-12',
    contractId: 'contract-6',
    clientId: 'client-6',
    clientName: 'Camila Ribeiro Oliveira',
    contractName: 'Revisão de Pensão Alimentícia',
    installmentNumber: 1,
    totalInstallments: 2,
    amount: 1000,
    dueDate: '2026-02-15',
    status: 'renegotiated',
    createdAt: '2026-01-10T09:00:00Z',
  },
  {
    id: 'inv-13',
    contractId: 'contract-4',
    clientId: 'client-5',
    clientName: 'Marcos Vinícius Pereira',
    contractName: 'Aposentadoria por Idade - Revisão',
    installmentNumber: 1,
    totalInstallments: 3,
    amount: 1500,
    dueDate: '2024-12-18',
    status: 'paid',
    paidAt: '2024-12-15T14:00:00Z',
    paymentMethod: 'pix',
    createdAt: '2024-11-18T10:00:00Z',
  },
  {
    id: 'inv-14',
    contractId: 'contract-4',
    clientId: 'client-5',
    clientName: 'Marcos Vinícius Pereira',
    contractName: 'Aposentadoria por Idade - Revisão',
    installmentNumber: 2,
    totalInstallments: 3,
    amount: 1500,
    dueDate: '2026-01-18',
    status: 'paid',
    paidAt: '2026-01-17T11:00:00Z',
    paymentMethod: 'transfer',
    createdAt: '2024-11-18T10:00:00Z',
  },
  {
    id: 'inv-15',
    contractId: 'contract-5',
    clientId: 'client-8',
    clientName: 'Patrícia Santos Nascimento',
    contractName: 'Reclamação - Rescisão Indireta',
    installmentNumber: 2,
    totalInstallments: 4,
    amount: 2000,
    dueDate: '2026-03-20',
    status: 'pending',
    createdAt: '2026-01-20T14:00:00Z',
  },
];

const MOCK_PAYMENTS: MockPayment[] = [
  {
    id: 'pay-1',
    clientName: 'Marcos Vinícius Pereira',
    amount: 1500,
    date: '2026-01-17T11:00:00Z',
    method: 'transfer',
    receiptUrl: '/receipts/1.pdf',
  },
  {
    id: 'pay-2',
    clientName: 'Patrícia Santos Nascimento',
    amount: 2000,
    date: '2026-02-18T10:30:00Z',
    method: 'pix',
    receiptUrl: '/receipts/2.pdf',
  },
  {
    id: 'pay-3',
    clientName: 'Juliana Mendes Ferreira',
    amount: 1000,
    date: '2025-11-02T10:00:00Z',
    method: 'card',
    receiptUrl: '/receipts/3.pdf',
  },
  {
    id: 'pay-4',
    clientName: 'Roberto Almeida Costa',
    amount: 1000,
    date: '2025-10-12T11:00:00Z',
    method: 'boleto',
    receiptUrl: '/receipts/4.pdf',
  },
  {
    id: 'pay-5',
    clientName: 'Roberto Almeida Costa',
    amount: 1000,
    date: '2025-09-10T09:00:00Z',
    method: 'pix',
    receiptUrl: '/receipts/5.pdf',
  },
  {
    id: 'pay-6',
    clientName: 'Pedro Henrique Lima',
    amount: 3000,
    date: '2025-06-07T14:00:00Z',
    method: 'pix',
    receiptUrl: '/receipts/6.pdf',
  },
  {
    id: 'pay-7',
    clientName: 'Juliana Mendes Ferreira',
    amount: 1000,
    date: '2025-09-30T16:00:00Z',
    method: 'pix',
    receiptUrl: '/receipts/7.pdf',
  },
  {
    id: 'pay-8',
    clientName: 'Marcos Vinícius Pereira',
    amount: 1500,
    date: '2024-12-15T14:00:00Z',
    method: 'pix',
    receiptUrl: '/receipts/8.pdf',
  },
];

const MOCK_OVERDUE: MockOverdue[] = [
  {
    id: 'ov-1',
    clientName: 'Roberto Almeida Costa',
    contractName: 'Despejo por Falta de Pagamento',
    installmentNumber: 5,
    totalInstallments: 6,
    amount: 1000,
    dueDate: '2025-11-10',
    daysOverdue: 109,
    penalty: 2180,
  },
  {
    id: 'ov-2',
    clientName: 'Roberto Almeida Costa',
    contractName: 'Despejo por Falta de Pagamento',
    installmentNumber: 6,
    totalInstallments: 6,
    amount: 1000,
    dueDate: '2025-12-10',
    daysOverdue: 79,
    penalty: 1580,
  },
  {
    id: 'ov-3',
    clientName: 'Fernanda Souza Silva',
    contractName: 'Indenização por Produto Defeituoso',
    installmentNumber: 1,
    totalInstallments: 4,
    amount: 1250,
    dueDate: '2026-01-15',
    daysOverdue: 43,
    penalty: 1075,
  },
  {
    id: 'ov-4',
    clientName: 'Camila Ribeiro Oliveira',
    contractName: 'Revisão de Pensão Alimentícia',
    installmentNumber: 2,
    totalInstallments: 2,
    amount: 1000,
    dueDate: '2026-02-01',
    daysOverdue: 26,
    penalty: 520,
  },
  {
    id: 'ov-5',
    clientName: 'Pedro Henrique Lima',
    contractName: 'Reclamação Trabalhista',
    installmentNumber: 3,
    totalInstallments: 4,
    amount: 3000,
    dueDate: '2025-08-08',
    daysOverdue: 203,
    penalty: 12180,
  },
];

const INVOICE_STATUS_OPTIONS = [
  { value: '', label: 'Todos' },
  ...Object.entries(INVOICE_STATUS_MAP).map(([value, { label }]) => ({
    value,
    label,
  })),
];

const MONTH_OPTIONS = [
  { value: '', label: 'Todos os meses' },
  { value: '2026-02', label: 'Fevereiro 2026' },
  { value: '2026-01', label: 'Janeiro 2026' },
  { value: '2025-12', label: 'Dezembro 2025' },
  { value: '2025-11', label: 'Novembro 2025' },
  { value: '2025-10', label: 'Outubro 2025' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.05 * i },
  }),
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

export function FinancialPage() {
  const [activeTab, setActiveTab] = useState('faturas');
  const [invoiceStatusFilter, setInvoiceStatusFilter] = useState('');
  const [monthFilter, setMonthFilter] = useState('');

  const filteredInvoices = useMemo(() => {
    return MOCK_INVOICES.filter((inv) => {
      const matchesStatus = !invoiceStatusFilter || inv.status === invoiceStatusFilter;
      const matchesMonth =
        !monthFilter ||
        inv.dueDate.startsWith(monthFilter) ||
        (inv.paidAt && inv.paidAt.startsWith(monthFilter));
      return matchesStatus && matchesMonth;
    });
  }, [invoiceStatusFilter, monthFilter]);

  const totalOverdue = useMemo(
    () =>
      MOCK_OVERDUE.reduce(
        (sum, o) => sum + o.amount + o.penalty,
        0
      ),
    []
  );

  const tabs = [
    { id: 'faturas', label: 'Faturas', icon: FileText },
    { id: 'pagamentos', label: 'Pagamentos', icon: Receipt },
    { id: 'inadimplencia', label: 'Inadimplência', icon: Ban },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <h1 className="text-2xl font-bold text-gray-900">Financeiro</h1>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
      >
        <motion.div variants={itemVariants}>
          <div className="relative overflow-hidden rounded-xl border-2 border-[#D4AF37]/30 bg-gradient-to-br from-amber-50/50 to-white p-6 shadow-lg">
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-amber-50" />
            <DollarSign className="relative size-10 text-amber-700 mb-3" />
            <p className="text-sm font-medium text-gray-500">
              Receita do Mês
            </p>
            <p className="mt-1 text-2xl font-bold text-amber-700">
              {formatCurrency(127450)}
            </p>
            <p className="mt-1 text-sm font-medium text-emerald-600">↑ 18%</p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="relative overflow-hidden rounded-xl border-2 border-[#0B2A5B]/20 bg-gradient-to-br from-blue-900/10 to-white p-6 shadow-lg">
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-blue-900/10" />
            <TrendingUp className="relative size-10 text-[#0B2A5B] mb-3" />
            <p className="text-sm font-medium text-gray-500">
              Receita Total (Ano)
            </p>
            <p className="mt-1 text-2xl font-bold text-[#0B2A5B]">
              {formatCurrency(892340)}
            </p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="relative overflow-hidden rounded-xl border-2 border-red-500/30 bg-gradient-to-br from-red-50/50 to-white p-6 shadow-lg">
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-red-50" />
            <AlertTriangle className="relative size-10 text-red-600 mb-3" />
            <p className="text-sm font-medium text-gray-500">
              Inadimplência
            </p>
            <p className="mt-1 text-2xl font-bold text-red-600">
              {formatCurrency(23800)}
            </p>
            <p className="mt-1 text-sm font-medium text-red-600">↑ 5%</p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="relative overflow-hidden rounded-xl border-2 border-[#1E63D6]/30 bg-gradient-to-br from-blue-50/50 to-white p-6 shadow-lg">
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-blue-50" />
            <Calendar className="relative size-10 text-[#1E63D6] mb-3" />
            <p className="text-sm font-medium text-gray-500">
              Parcelas a Vencer
            </p>
            <p className="mt-1 text-2xl font-bold text-[#1E63D6]">
              {formatCurrency(67200)}
            </p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="relative overflow-hidden rounded-xl border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-50/50 to-white p-6 shadow-lg">
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-emerald-50" />
            <CreditCard className="relative size-10 text-emerald-600 mb-3" />
            <p className="text-sm font-medium text-gray-500">
              Ticket Médio
            </p>
            <p className="mt-1 text-2xl font-bold text-emerald-600">
              {formatCurrency(8950)}
            </p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <motion.div variants={itemVariants}>
          <Card className="h-[280px] sm:h-[360px] flex flex-col">
            <CardHeader title="Receita Mensal" />
            <CardBody className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={RECEITA_MENSAL_DATA}
                  margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="receitaGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#1E63D6"
                        stopOpacity={0.5}
                      />
                      <stop
                        offset="100%"
                        stopColor="#1E63D6"
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#F3F4F6"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11 }}
                    stroke="#9CA3AF"
                  />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    stroke="#9CA3AF"
                    tickFormatter={(v) =>
                      `R$ ${(v / 1000).toFixed(0)}k`
                    }
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid #F3F4F6',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                    }}
                    formatter={(value: number | undefined) => [
                      formatCurrency(value ?? 0),
                      'Receita',
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#1E63D6"
                    strokeWidth={2}
                    fill="url(#receitaGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="h-[280px] sm:h-[360px] flex flex-col">
            <CardHeader title="Receita por Área" />
            <CardBody className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={RECEITA_POR_AREA_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) =>
                      `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                  >
                    {RECEITA_POR_AREA_DATA.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid #F3F4F6',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                    }}
                    formatter={(value: number | undefined) => [
                      formatCurrency(value ?? 0),
                      '',
                    ]}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div variants={containerVariants} initial="hidden" animate="visible">
        <Tabs
          tabs={tabs}
          activeTabId={activeTab}
          onTabChange={setActiveTab}
        >
          <AnimatePresence mode="wait">
            {activeTab === 'faturas' && (
              <motion.div
                key="faturas"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex flex-col sm:flex-row gap-4">
                  <Select
                    options={INVOICE_STATUS_OPTIONS}
                    value={invoiceStatusFilter}
                    onChange={(e) => setInvoiceStatusFilter(e.target.value)}
                    className="w-full sm:w-48"
                    selectClassName="border-gray-200"
                  />
                  <Select
                    options={MONTH_OPTIONS}
                    value={monthFilter}
                    onChange={(e) => setMonthFilter(e.target.value)}
                    className="w-full sm:w-48"
                    selectClassName="border-gray-200"
                  />
                </div>
                <Card padding="none">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableCell header>Cliente</TableCell>
                          <TableCell header>Contrato</TableCell>
                          <TableCell header>Parcela</TableCell>
                          <TableCell header>Valor</TableCell>
                          <TableCell header>Vencimento</TableCell>
                          <TableCell header>Status</TableCell>
                          <TableCell header>Pago em</TableCell>
                          <TableCell header>Método</TableCell>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredInvoices.map((inv) => (
                          <TableRow key={inv.id}>
                            <TableCell className="font-medium text-gray-900">
                              {inv.clientName}
                            </TableCell>
                            <TableCell className="text-gray-600">
                              {inv.contractName ?? inv.contractId}
                            </TableCell>
                            <TableCell className="text-gray-600">
                              {inv.installmentNumber}/{inv.totalInstallments}
                            </TableCell>
                            <TableCell className="font-medium">
                              {formatCurrency(inv.amount)}
                            </TableCell>
                            <TableCell className="text-gray-600">
                              {formatDate(inv.dueDate)}
                            </TableCell>
                            <TableCell>
                              <StatusBadge
                                status={inv.status}
                                statusMap={INVOICE_STATUS_MAP}
                                fallbackLabel={inv.status}
                              />
                            </TableCell>
                            <TableCell className="text-gray-600">
                              {inv.paidAt
                                ? formatDate(inv.paidAt)
                                : '—'}
                            </TableCell>
                            <TableCell>
                              {inv.paymentMethod ? (
                                <Badge variant="default" size="sm">
                                  {PAYMENT_METHOD_MAP[inv.paymentMethod]}
                                </Badge>
                              ) : (
                                '—'
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </Card>
              </motion.div>
            )}

            {activeTab === 'pagamentos' && (
              <motion.div
                key="pagamentos"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {MOCK_PAYMENTS.map((pay) => (
                  <Card
                    key={pay.id}
                    className="hover:shadow-md transition-shadow"
                  >
                    <CardBody className="flex flex-row items-center justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-gray-900 truncate">
                          {pay.clientName}
                        </p>
                        <p className="text-lg font-bold text-emerald-600 mt-0.5">
                          {formatCurrency(pay.amount)}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          {formatDate(pay.date)}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <Badge variant="info" size="sm">
                          {PAYMENT_METHOD_MAP[pay.method]}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#1E63D6] hover:text-[#1550B0]"
                          onClick={() => window.open(pay.receiptUrl)}
                        >
                          Comprovante
                        </Button>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </motion.div>
            )}

            {activeTab === 'inadimplencia' && (
              <motion.div
                key="inadimplencia"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="rounded-xl border-2 border-red-500/20 bg-red-50/50 p-6">
                  <p className="text-sm font-medium text-gray-500">
                    Total em atraso
                  </p>
                  <p className="text-3xl font-bold text-red-600 mt-1">
                    {formatCurrency(totalOverdue)}
                  </p>
                </div>
                <Card padding="none">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableCell header>Cliente</TableCell>
                          <TableCell header>Contrato</TableCell>
                          <TableCell header>Parcela</TableCell>
                          <TableCell header>Valor</TableCell>
                          <TableCell header>Vencimento</TableCell>
                          <TableCell header>Dias em atraso</TableCell>
                          <TableCell header>Multa calculada</TableCell>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {MOCK_OVERDUE.map((ov) => (
                          <TableRow
                            key={ov.id}
                            className="bg-red-50/50 hover:bg-red-100"
                          >
                            <TableCell className="font-medium text-gray-900">
                              {ov.clientName}
                            </TableCell>
                            <TableCell className="text-gray-600">
                              {ov.contractName}
                            </TableCell>
                            <TableCell className="text-gray-600">
                              {ov.installmentNumber}/{ov.totalInstallments}
                            </TableCell>
                            <TableCell className="font-medium text-red-600">
                              {formatCurrency(ov.amount)}
                            </TableCell>
                            <TableCell className="text-gray-600">
                              {formatDate(ov.dueDate)}
                            </TableCell>
                            <TableCell>
                              <Badge variant="danger" size="sm">
                                {ov.daysOverdue} dias
                              </Badge>
                            </TableCell>
                            <TableCell className="font-medium text-red-600">
                              {formatCurrency(ov.penalty)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}
