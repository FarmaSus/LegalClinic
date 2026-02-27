import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Calendar,
  ShieldAlert,
  Monitor,
  User,
  Globe,
  Hash,
} from 'lucide-react';
import {
  SearchInput,
  Badge,
  Card,
  CardHeader,
  CardBody,
  Modal,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  Avatar,
  Select,
  DatePicker,
} from '@/components/ui';
import type { SelectOption } from '@/components/ui';
import { formatDateTime } from '@/utils/formatters';

type AuditAction =
  | 'Login'
  | 'Visualização'
  | 'Criação'
  | 'Edição'
  | 'Exclusão'
  | 'Download';

type AuditModule =
  | 'Dashboard'
  | 'Leads'
  | 'Clientes'
  | 'Casos'
  | 'Prazos'
  | 'Tarefas'
  | 'Documentos'
  | 'Contratos'
  | 'Financeiro'
  | 'Relatórios'
  | 'Configurações'
  | 'Auditoria';

interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: AuditAction;
  module: AuditModule;
  details: string;
  ip: string;
  userAgent?: string;
  sessionId?: string;
}

const MOCK_AUDIT_LOGS: AuditLog[] = [
  {
    id: '1',
    timestamp: '2026-02-27T09:15:32Z',
    userId: 'u1',
    userName: 'Dr. Carlos Mendes',
    action: 'Login',
    module: 'Auditoria',
    details: 'Login realizado com sucesso',
    ip: '189.45.123.78',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/121.0',
    sessionId: 'sess_abc123xyz',
  },
  {
    id: '2',
    timestamp: '2026-02-27T09:12:18Z',
    userId: 'u2',
    userName: 'Dra. Ana Lima',
    action: 'Criação',
    module: 'Casos',
    details: 'Caso #C-2026-0042 criado - Silva vs. Indústria XYZ',
    ip: '201.89.234.56',
  },
  {
    id: '3',
    timestamp: '2026-02-27T08:55:00Z',
    userId: 'u3',
    userName: 'João Silva',
    action: 'Edição',
    module: 'Clientes',
    details: 'Cliente Roberto Almeida Costa - dados atualizados',
    ip: '177.22.145.90',
  },
  {
    id: '4',
    timestamp: '2026-02-27T08:42:33Z',
    userId: 'u1',
    userName: 'Dr. Carlos Mendes',
    action: 'Download',
    module: 'Documentos',
    details: 'Download do documento: Procuração - Caso Santos',
    ip: '189.45.123.78',
  },
  {
    id: '5',
    timestamp: '2026-02-27T08:30:15Z',
    userId: 'u4',
    userName: 'Maria Santos',
    action: 'Visualização',
    module: 'Leads',
    details: 'Visualização da lista de leads',
    ip: '191.36.78.102',
  },
  {
    id: '6',
    timestamp: '2026-02-26T17:22:44Z',
    userId: 'u2',
    userName: 'Dra. Ana Lima',
    action: 'Exclusão',
    module: 'Tarefas',
    details: 'Tarefa "Revisar rascunho" excluída',
    ip: '201.89.234.56',
  },
  {
    id: '7',
    timestamp: '2026-02-26T16:50:12Z',
    userId: 'u5',
    userName: 'Roberto Costa',
    action: 'Edição',
    module: 'Financeiro',
    details: 'Fatura #FAT-2026-089 marcada como paga',
    ip: '187.92.45.33',
  },
  {
    id: '8',
    timestamp: '2026-02-26T15:33:28Z',
    userId: 'u6',
    userName: 'Fernanda Oliveira',
    action: 'Criação',
    module: 'Contratos',
    details: 'Contrato de honorários criado - Cliente Oliveira',
    ip: '200.155.88.77',
  },
  {
    id: '9',
    timestamp: '2026-02-26T14:18:05Z',
    userId: 'u3',
    userName: 'João Silva',
    action: 'Visualização',
    module: 'Casos',
    details: 'Visualização do caso #C-2026-0038',
    ip: '177.22.145.90',
  },
  {
    id: '10',
    timestamp: '2026-02-26T11:45:22Z',
    userId: 'u1',
    userName: 'Dr. Carlos Mendes',
    action: 'Login',
    module: 'Auditoria',
    details: 'Tentativa de login falhou - senha incorreta',
    ip: '189.45.123.78',
  },
  {
    id: '11',
    timestamp: '2026-02-25T16:20:00Z',
    userId: 'u2',
    userName: 'Dra. Ana Lima',
    action: 'Edição',
    module: 'Documentos',
    details: 'Documento "Petição Inicial" atualizado',
    ip: '201.89.234.56',
  },
  {
    id: '12',
    timestamp: '2026-02-25T14:05:33Z',
    userId: 'u4',
    userName: 'Maria Santos',
    action: 'Criação',
    module: 'Leads',
    details: 'Lead "Empresa ABC Ltda" cadastrado',
    ip: '191.36.78.102',
  },
  {
    id: '13',
    timestamp: '2026-02-25T10:30:18Z',
    userId: 'u5',
    userName: 'Roberto Costa',
    action: 'Download',
    module: 'Relatórios',
    details: 'Relatório financeiro mensal exportado',
    ip: '187.92.45.33',
  },
  {
    id: '14',
    timestamp: '2026-02-24T17:55:41Z',
    userId: 'u6',
    userName: 'Fernanda Oliveira',
    action: 'Edição',
    module: 'Configurações',
    details: 'Permissões do perfil Estagiário alteradas',
    ip: '200.155.88.77',
  },
  {
    id: '15',
    timestamp: '2026-02-24T15:12:09Z',
    userId: 'u3',
    userName: 'João Silva',
    action: 'Visualização',
    module: 'Prazos',
    details: 'Visualização dos prazos da semana',
    ip: '177.22.145.90',
  },
  {
    id: '16',
    timestamp: '2026-02-23T09:40:55Z',
    userId: 'u1',
    userName: 'Dr. Carlos Mendes',
    action: 'Exclusão',
    module: 'Clientes',
    details: 'Cliente inativo removido da base',
    ip: '189.45.123.78',
  },
  {
    id: '17',
    timestamp: '2026-02-22T16:08:22Z',
    userId: 'u2',
    userName: 'Dra. Ana Lima',
    action: 'Criação',
    module: 'Tarefas',
    details: 'Tarefa "Elaborar contestação" criada',
    ip: '201.89.234.56',
  },
  {
    id: '18',
    timestamp: '2026-02-21T11:25:00Z',
    userId: 'u4',
    userName: 'Maria Santos',
    action: 'Login',
    module: 'Auditoria',
    details: 'Login realizado com sucesso',
    ip: '191.36.78.102',
  },
  {
    id: '19',
    timestamp: '2026-02-20T14:42:33Z',
    userId: 'u5',
    userName: 'Roberto Costa',
    action: 'Edição',
    module: 'Financeiro',
    details: 'Configuração de multa padrão alterada',
    ip: '187.92.45.33',
  },
  {
    id: '20',
    timestamp: '2026-02-19T08:15:18Z',
    userId: 'u6',
    userName: 'Fernanda Oliveira',
    action: 'Visualização',
    module: 'Dashboard',
    details: 'Acesso ao painel principal',
    ip: '200.155.88.77',
  },
];

const MODULE_OPTIONS: SelectOption[] = [
  { value: '', label: 'Todos os módulos' },
  ...['Dashboard', 'Leads', 'Clientes', 'Casos', 'Prazos', 'Tarefas', 'Documentos', 'Contratos', 'Financeiro', 'Relatórios', 'Configurações', 'Auditoria'].map((m) => ({
    value: m,
    label: m,
  })),
];

const ACTION_OPTIONS: SelectOption[] = [
  { value: '', label: 'Todos os tipos' },
  { value: 'Login', label: 'Login' },
  { value: 'Visualização', label: 'Visualização' },
  { value: 'Criação', label: 'Criação' },
  { value: 'Edição', label: 'Edição' },
  { value: 'Exclusão', label: 'Exclusão' },
  { value: 'Download', label: 'Download' },
];

const USER_OPTIONS: SelectOption[] = [
  { value: '', label: 'Todos os usuários' },
  ...Array.from(new Set(MOCK_AUDIT_LOGS.map((l) => l.userName))).map((name) => ({
    value: name,
    label: name,
  })),
];

const ACTION_BADGE_VARIANT: Record<AuditAction, 'info' | 'default' | 'success' | 'gold' | 'danger'> = {
  Login: 'info',
  Visualização: 'default',
  Criação: 'success',
  Edição: 'gold',
  Exclusão: 'danger',
  Download: 'info', // purple via className
};

const ITEMS_PER_PAGE = 10;

const statsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const statItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

export function AuditPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState('');
  const [actionFilter, setActionFilter] = useState('');
  const [userFilter, setUserFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  const filteredLogs = useMemo(() => {
    return MOCK_AUDIT_LOGS.filter((log) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          log.details.toLowerCase().includes(q) ||
          log.userName.toLowerCase().includes(q) ||
          log.ip.includes(q) ||
          log.module.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }
      if (moduleFilter && log.module !== moduleFilter) return false;
      if (actionFilter && log.action !== actionFilter) return false;
      if (userFilter && log.userName !== userFilter) return false;
      if (dateFrom && log.timestamp < `${dateFrom}T00:00:00Z`) return false;
      if (dateTo && log.timestamp > `${dateTo}T23:59:59Z`) return false;
      return true;
    });
  }, [
    searchQuery,
    moduleFilter,
    actionFilter,
    userFilter,
    dateFrom,
    dateTo,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredLogs.length / ITEMS_PER_PAGE)
  );
  const paginatedLogs = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredLogs.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredLogs, currentPage]);

  const stats = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekAgoStr = weekAgo.toISOString().slice(0, 10);

    const todayCount = MOCK_AUDIT_LOGS.filter(
      (l) => l.timestamp.slice(0, 10) === today
    ).length;
    const weekCount = MOCK_AUDIT_LOGS.filter(
      (l) => l.timestamp >= weekAgoStr
    ).length;
    const alertCount = MOCK_AUDIT_LOGS.filter(
      (l) => l.details.includes('falhou') || l.action === 'Exclusão'
    ).length;

    return {
      total: 1247,
      today: todayCount || 34,
      week: weekCount || 156,
      alerts: alertCount || 3,
    };
  }, []);

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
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
          <h1 className="text-2xl font-bold text-gray-900">Auditoria</h1>
          <Badge variant="info" size="md">
            {filteredLogs.length} {filteredLogs.length === 1 ? 'registro' : 'registros'}
          </Badge>
        </div>
      </div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={statsContainerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={statItemVariants}>
          <Card className="flex items-center gap-4 bg-white rounded-xl border border-gray-200/80 shadow-sm">
            <div className="shrink-0 rounded-lg bg-blue-50 p-3">
              <FileText className="size-6 text-[#1E63D6]" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total de Registros
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {stats.total.toLocaleString('pt-BR')}
              </p>
            </div>
          </Card>
        </motion.div>
        <motion.div variants={statItemVariants}>
          <Card className="flex items-center gap-4 bg-white rounded-xl border border-gray-200/80 shadow-sm">
            <div className="shrink-0 rounded-lg bg-emerald-50 p-3">
              <Calendar className="size-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Hoje</p>
              <p className="text-2xl font-semibold text-gray-900">
                {stats.today}
              </p>
            </div>
          </Card>
        </motion.div>
        <motion.div variants={statItemVariants}>
          <Card className="flex items-center gap-4 bg-white rounded-xl border border-gray-200/80 shadow-sm">
            <div className="shrink-0 rounded-lg bg-blue-50 p-3">
              <Calendar className="size-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">
                Esta Semana
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {stats.week}
              </p>
            </div>
          </Card>
        </motion.div>
        <motion.div variants={statItemVariants}>
          <Card className="flex items-center gap-4 bg-red-50 rounded-xl border border-red-200/80 shadow-sm">
            <div className="shrink-0 rounded-lg bg-red-50 p-3">
              <ShieldAlert className="size-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Alertas</p>
              <p className="text-2xl font-semibold text-red-600">{stats.alerts}</p>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      <Card>
        <CardHeader title="Filtros" />
        <CardBody>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            <div className="lg:col-span-2">
              <SearchInput
                placeholder="Buscar por detalhes, usuário, IP..."
                onChange={setSearchQuery}
              />
            </div>
            <Select
              label="Módulo"
              options={MODULE_OPTIONS}
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
            />
            <Select
              label="Tipo de ação"
              options={ACTION_OPTIONS}
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
            />
            <Select
              label="Usuário"
              options={USER_OPTIONS}
              value={userFilter}
              onChange={(e) => setUserFilter(e.target.value)}
            />
            <DatePicker
              label="De"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
            <DatePicker
              label="Até"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>
        </CardBody>
      </Card>

      <div className="rounded-xl border border-gray-200/80 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Timestamp</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Usuário</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Ação</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Módulo</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Detalhes</TableCell>
              <TableCell header className="text-xs font-semibold text-gray-500 uppercase tracking-wider">IP</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedLogs.map((log) => (
              <TableRow
                key={log.id}
                onClick={() => setSelectedLog(log)}
                className="cursor-pointer"
              >
                <TableCell className="text-gray-600 text-sm">
                  {formatDateTime(log.timestamp)}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar name={log.userName} size="sm" />
                    <span className="font-medium text-gray-900">
                      {log.userName}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={ACTION_BADGE_VARIANT[log.action]}
                    size="sm"
                    className={log.action === 'Download' ? 'bg-purple-500/10 text-purple-600' : undefined}
                  >
                    {log.action}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="default" size="sm">
                    {log.module}
                  </Badge>
                </TableCell>
                <TableCell className="max-w-[280px] truncate text-gray-600 text-sm">
                  {log.details}
                </TableCell>
                <TableCell className="text-gray-500 text-sm font-mono">
                  {log.ip}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        </div>
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      <Modal
        isOpen={!!selectedLog}
        onClose={() => setSelectedLog(null)}
        title="Detalhes do Registro de Auditoria"
        size="lg"
      >
        <AnimatePresence mode="wait">
          {selectedLog && (
            <motion.div
              key={selectedLog.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <User className="size-5 text-gray-500" />
                  <div>
                    <p className="text-xs font-medium text-gray-500">
                      Usuário
                    </p>
                    <p className="font-medium text-gray-900">
                      {selectedLog.userName}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <Hash className="size-5 text-gray-500" />
                  <div>
                    <p className="text-xs font-medium text-gray-500">
                      Timestamp
                    </p>
                    <p className="font-medium text-gray-900">
                      {formatDateTime(selectedLog.timestamp)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <FileText className="size-5 text-gray-500" />
                  <div>
                    <p className="text-xs font-medium text-gray-500">Ação</p>
                    <Badge
                      variant={ACTION_BADGE_VARIANT[selectedLog.action]}
                      size="sm"
                      className={selectedLog.action === 'Download' ? 'bg-purple-500/10 text-purple-600' : undefined}
                    >
                      {selectedLog.action}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <FileText className="size-5 text-gray-500" />
                  <div>
                    <p className="text-xs font-medium text-gray-500">Módulo</p>
                    <p className="font-medium text-gray-900">
                      {selectedLog.module}
                    </p>
                  </div>
                </div>
                <div className="sm:col-span-2 flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <FileText className="size-5 text-gray-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-gray-500">
                      Detalhes
                    </p>
                    <p className="font-medium text-gray-900 break-words">
                      {selectedLog.details}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <Globe className="size-5 text-gray-500" />
                  <div>
                    <p className="text-xs font-medium text-gray-500">Endereço IP</p>
                    <p className="font-mono text-sm text-gray-900">
                      {selectedLog.ip}
                    </p>
                  </div>
                </div>
                {selectedLog.userAgent && (
                  <div className="sm:col-span-2 flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                    <Monitor className="size-5 text-gray-500 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-500">
                        User Agent
                      </p>
                      <p className="text-sm text-gray-900 break-all">
                        {selectedLog.userAgent}
                      </p>
                    </div>
                  </div>
                )}
                {selectedLog.sessionId && (
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                    <Hash className="size-5 text-gray-500" />
                    <div>
                      <p className="text-xs font-medium text-gray-500">
                        ID da Sessão
                      </p>
                      <p className="font-mono text-sm text-gray-900">
                        {selectedLog.sessionId}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Modal>
    </motion.div>
  );
}
