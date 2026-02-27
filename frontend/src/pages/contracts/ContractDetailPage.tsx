import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Send,
  PenLine,
  XCircle,
  FileDown,
  FileCheck,
  FileEdit,
} from 'lucide-react';
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  Badge,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  StatusBadge,
} from '@/components/ui';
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

const INSTALLMENT_STATUS_MAP: Record<string, { label: string; className: string }> =
  {
    pending: { label: 'Pendente', className: 'bg-amber-50 text-amber-600' },
    paid: { label: 'Pago', className: 'bg-emerald-50 text-emerald-600' },
    overdue: { label: 'Vencido', className: 'bg-red-50 text-red-600' },
  };

const PAYMENT_METHOD_MAP: Record<string, string> = {
  pix: 'PIX',
  card: 'Cartão',
  boleto: 'Boleto',
  transfer: 'Transferência',
};

interface Installment {
  id: string;
  number: number;
  amount: number;
  dueDate: string;
  status: 'pending' | 'paid' | 'overdue';
  paidAt?: string;
  paymentMethod?: string;
  receiptUrl?: string;
}

const MOCK_CONTRACT: Contract = {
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

function getInstallmentsForContract(contract: Contract): Installment[] {
  if (contract.id === 'contract-2') {
    return [
      {
        id: 'inst-j1',
        number: 1,
        amount: 1000,
        dueDate: '2025-10-01',
        status: 'paid',
        paidAt: '2025-09-30T16:00:00Z',
        paymentMethod: 'pix',
        receiptUrl: '/receipts/j1.pdf',
      },
      {
        id: 'inst-j2',
        number: 2,
        amount: 1000,
        dueDate: '2025-11-01',
        status: 'paid',
        paidAt: '2025-11-02T10:00:00Z',
        paymentMethod: 'card',
        receiptUrl: '/receipts/j2.pdf',
      },
    ];
  }
  return [
  {
    id: 'inst-1',
    number: 1,
    amount: 1000,
    dueDate: '2025-07-10',
    status: 'paid',
    paidAt: '2025-07-09T10:00:00Z',
    paymentMethod: 'pix',
    receiptUrl: '/receipts/1.pdf',
  },
  {
    id: 'inst-2',
    number: 2,
    amount: 1000,
    dueDate: '2025-08-10',
    status: 'paid',
    paidAt: '2025-08-08T14:00:00Z',
    paymentMethod: 'transfer',
    receiptUrl: '/receipts/2.pdf',
  },
  {
    id: 'inst-3',
    number: 3,
    amount: 1000,
    dueDate: '2025-09-10',
    status: 'paid',
    paidAt: '2025-09-10T09:00:00Z',
    paymentMethod: 'pix',
    receiptUrl: '/receipts/3.pdf',
  },
  {
    id: 'inst-4',
    number: 4,
    amount: 1000,
    dueDate: '2025-10-10',
    status: 'paid',
    paidAt: '2025-10-12T11:00:00Z',
    paymentMethod: 'boleto',
    receiptUrl: '/receipts/4.pdf',
  },
  {
    id: 'inst-5',
    number: 5,
    amount: 1000,
    dueDate: '2025-11-10',
    status: 'overdue',
  },
  {
    id: 'inst-6',
    number: 6,
    amount: 1000,
    dueDate: '2025-12-10',
    status: 'overdue',
  },
  ];
}

const TIMELINE_STEPS = [
  { id: 'draft', label: 'Rascunho', date: '2025-06-05', icon: FileEdit },
  { id: 'sent', label: 'Enviado', date: '2025-06-08', icon: Send },
  { id: 'signed', label: 'Assinado', date: '2025-06-10', icon: FileCheck },
] as const;

function getDaysOverdue(dueDate: string): number {
  const due = new Date(dueDate);
  const now = new Date();
  const diff = now.getTime() - due.getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

const ALL_MOCK_CONTRACTS: Contract[] = [
  MOCK_CONTRACT,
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
];

export function ContractDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const contract =
    ALL_MOCK_CONTRACTS.find((c) => c.id === id) ?? MOCK_CONTRACT;

  if (!contract) {
    return null;
  }

  const multaJuros = contract.lateFee && contract.interestRate
    ? `Multa ${contract.lateFee}% | Juros ${contract.interestRate}%/mês`
    : '—';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          iconLeft={<ArrowLeft className="size-4" />}
          onClick={() => navigate('/contracts')}
        >
          Voltar
        </Button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              {contract.clientName}
            </h1>
            <StatusBadge
              status={contract.type}
              statusMap={CONTRACT_TYPE_MAP}
              className="text-base px-3 py-1.5"
            />
            <StatusBadge
              status={contract.status}
              statusMap={CONTRACT_STATUS_MAP}
              className="text-base px-3 py-1.5"
            />
          </div>
          <p className="text-gray-600">{contract.caseName}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            iconLeft={<Send className="size-4" />}
            disabled={contract.status !== 'draft'}
          >
            Enviar
          </Button>
          <Button
            variant="secondary"
            size="sm"
            iconLeft={<PenLine className="size-4" />}
            disabled={contract.status !== 'sent'}
          >
            Assinar
          </Button>
          <Button
            variant="danger"
            size="sm"
            iconLeft={<XCircle className="size-4" />}
            disabled={contract.status === 'cancelled'}
          >
            Cancelar
          </Button>
          <Button
            variant="gold"
            size="sm"
            iconLeft={<FileDown className="size-4" />}
          >
            Gerar PDF
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Card className="bg-white rounded-xl border border-gray-200/80 shadow-sm">
          <CardBody className="text-center">
            <p className="text-sm text-gray-500">Valor Total</p>
            <p className="text-lg sm:text-xl font-bold text-amber-700 mt-1">
              {formatCurrency(contract.totalValue)}
            </p>
          </CardBody>
        </Card>
        <Card className="bg-white rounded-xl border border-gray-200/80 shadow-sm">
          <CardBody className="text-center">
            <p className="text-sm text-gray-500">Entrada</p>
            <p className="text-lg sm:text-xl font-bold text-gray-900 mt-1">
              {formatCurrency(contract.downPayment)}
            </p>
          </CardBody>
        </Card>
        <Card className="bg-white rounded-xl border border-gray-200/80 shadow-sm">
          <CardBody className="text-center">
            <p className="text-sm text-gray-500">Parcelas</p>
            <p className="text-lg sm:text-xl font-bold text-gray-900 mt-1">
              {contract.installments}x
            </p>
          </CardBody>
        </Card>
        <Card className="bg-white rounded-xl border border-gray-200/80 shadow-sm">
          <CardBody className="text-center">
            <p className="text-sm text-gray-500">Multa/Juros</p>
            <p className="text-base font-medium text-gray-900 mt-1">
              {multaJuros}
            </p>
          </CardBody>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
      >
        <Card className="bg-white rounded-xl border border-gray-200/80 shadow-sm">
          <CardHeader title="Status do Contrato" />
          <CardBody>
            <div className="flex items-center gap-2 sm:gap-6 overflow-x-auto pb-2">
              {TIMELINE_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === TIMELINE_STEPS.length - 1;
                const isActive =
                  (contract.status === 'draft' && step.id === 'draft') ||
                  (contract.status === 'sent' && ['draft', 'sent'].includes(step.id)) ||
                  (contract.status === 'signed');

                return (
                  <div
                    key={step.id}
                    className="flex items-center shrink-0"
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-colors ${
                          isActive
                            ? 'border-[#1E63D6] bg-blue-50 text-[#1E63D6]'
                            : 'border-gray-200 bg-gray-50 text-gray-500'
                        }`}
                      >
                        <Icon className="size-5" />
                      </div>
                      <p
                        className={`mt-2 text-sm font-medium ${
                          isActive ? 'text-gray-900' : 'text-gray-500'
                        }`}
                      >
                        {step.label}
                      </p>
                      <p className="text-xs text-gray-500">{step.date}</p>
                    </div>
                    {!isLast && (
                      <div
                        className={`w-8 sm:w-16 h-0.5 mx-2 ${
                          isActive ? 'bg-[#1E63D6]' : 'bg-gray-100'
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </CardBody>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <Card padding="none" className="bg-white rounded-xl border border-gray-200/80 shadow-sm">
          <CardHeader title="Parcelas" className="px-6 pt-6 pb-4" />
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Parcela #</TableCell>
                  <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Valor</TableCell>
                  <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Vencimento</TableCell>
                  <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</TableCell>
                  <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Pago em</TableCell>
                  <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Método</TableCell>
                  <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Comprovante</TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {getInstallmentsForContract(contract).map((inst) => {
                  const daysOverdue =
                    inst.status === 'overdue'
                      ? getDaysOverdue(inst.dueDate)
                      : 0;

                  return (
                    <TableRow
                      key={inst.id}
                      className={
                        inst.status === 'overdue'
                          ? 'bg-red-50/50'
                          : undefined
                      }
                    >
                      <TableCell className="font-medium">
                        {inst.number}/{contract.installments}
                      </TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(inst.amount)}
                      </TableCell>
                      <TableCell>
                        <span
                          className={
                            inst.status === 'overdue'
                              ? 'text-red-600 font-medium'
                              : ''
                          }
                        >
                          {formatDate(inst.dueDate)}
                          {daysOverdue > 0 && (
                            <span className="ml-1 text-xs text-red-600">
                              ({daysOverdue}d atraso)
                            </span>
                          )}
                        </span>
                      </TableCell>
                      <TableCell>
                        <StatusBadge
                          status={inst.status}
                          statusMap={INSTALLMENT_STATUS_MAP}
                          fallbackLabel={inst.status}
                        />
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {inst.paidAt
                          ? formatDate(inst.paidAt)
                          : '—'}
                      </TableCell>
                      <TableCell>
                        {inst.paymentMethod ? (
                          <Badge variant="default" size="sm">
                            {PAYMENT_METHOD_MAP[inst.paymentMethod] ??
                              inst.paymentMethod}
                          </Badge>
                        ) : (
                          '—'
                        )}
                      </TableCell>
                      <TableCell>
                        {inst.receiptUrl ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 text-[#1E63D6] hover:text-[#1550B0]"
                            onClick={() => window.open(inst.receiptUrl)}
                          >
                            Ver
                          </Button>
                        ) : (
                          '—'
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
