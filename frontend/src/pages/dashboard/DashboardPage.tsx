import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Users, Briefcase, CheckSquare, Calendar, DollarSign,
  AlertTriangle, TrendingUp, MessageSquare, UserPlus,
  Stethoscope, ListTodo, FileSignature,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area,
} from 'recharts';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Stat, Card, CardHeader, CardBody, Badge, Avatar, Button } from '@/components/ui';
import { formatCurrency } from '@/utils/formatters';
import { clsx } from 'clsx';

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const casosPorStatusData = [
  { name: 'Triagem', value: 12 },
  { name: 'Documentação', value: 28 },
  { name: 'Elaboração', value: 34 },
  { name: 'Revisão', value: 18 },
  { name: 'Protocolado', value: 24 },
  { name: 'Andamento', value: 22 },
  { name: 'Aguard.', value: 10 },
  { name: 'Encerrado', value: 8 },
];

const receitaMensalData = [
  { name: 'Set', value: 85000 },
  { name: 'Out', value: 92000 },
  { name: 'Nov', value: 101000 },
  { name: 'Dez', value: 98000 },
  { name: 'Jan', value: 115000 },
  { name: 'Fev', value: 127450 },
];

const prazosCriticos = [
  { id: '1', title: 'Contestação', caseName: 'Processo 1234', date: '2026-03-01', daysLeft: 2, priority: 'danger' as const },
  { id: '2', title: 'Audiência Preliminar', caseName: 'Caso Maria Silva', date: '2026-03-04', daysLeft: 5, priority: 'warning' as const },
  { id: '3', title: 'Petição Inicial', caseName: 'Processo 5678', date: '2026-03-07', daysLeft: 8, priority: 'info' as const },
  { id: '4', title: 'Recurso', caseName: 'Caso João Santos', date: '2026-03-10', daysLeft: 11, priority: 'info' as const },
  { id: '5', title: 'Alegações Finais', caseName: 'Processo 9012', date: '2026-03-15', daysLeft: 16, priority: 'default' as const },
];

const atividadesRecentes = [
  { id: '1', action: 'Dr. Carlos registrou atendimento', detail: 'Caso Maria Silva', time: 'Há 15 min', avatar: 'DC' },
  { id: '2', action: 'Documento enviado', detail: 'Procuração - Processo 1234', time: 'Há 32 min', avatar: 'AS' },
  { id: '3', action: 'Pagamento recebido', detail: 'R$ 3.500,00 - Caso Oliveira', time: 'Há 1h', avatar: 'FL' },
  { id: '4', action: 'Status alterado', detail: 'Caso Santos → Em andamento', time: 'Há 2h', avatar: 'JS' },
  { id: '5', action: 'Nova tarefa criada', detail: 'Elaborar petição inicial', time: 'Há 3h', avatar: 'MS' },
];

const tarefasPendentes = [
  { id: '1', title: 'Revisar contrato de prestação', priority: 'urgent' as const, assignee: 'Dr. Carlos Mendes', dueDate: '28/02' },
  { id: '2', title: 'Elaborar petição inicial', priority: 'high' as const, assignee: 'Dra. Ana Lima', dueDate: '01/03' },
  { id: '3', title: 'Enviar documentação ao cliente', priority: 'medium' as const, assignee: 'João Silva', dueDate: '02/03' },
  { id: '4', title: 'Atualizar status do caso', priority: 'low' as const, assignee: 'Maria Santos', dueDate: '03/03' },
  { id: '5', title: 'Preparar alegações finais', priority: 'high' as const, assignee: 'Dr. Carlos Mendes', dueDate: '05/03' },
];

const priorityVariant = { urgent: 'danger' as const, high: 'warning' as const, medium: 'info' as const, low: 'default' as const };
const priorityLabel = { urgent: 'Urgente', high: 'Alta', medium: 'Média', low: 'Baixa' };

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}

function fmtDatePt(d: string) { return format(new Date(d), "d 'de' MMM", { locale: ptBR }); }

export function DashboardPage() {
  const greeting = useMemo(() => getGreeting(), []);
  const currentDate = useMemo(() => format(new Date(), "EEEE, d 'de' MMMM 'de' yyyy", { locale: ptBR }), []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{greeting}, Dr. Carlos</h1>
          <p className="mt-0.5 text-sm text-gray-500 capitalize">{currentDate}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" iconLeft={<UserPlus className="size-4" />}>Novo Cliente</Button>
          <Button variant="secondary" size="sm" iconLeft={<Briefcase className="size-4" />}>Novo Caso</Button>
          <Button variant="secondary" size="sm" iconLeft={<Stethoscope className="size-4" />}>Atendimento</Button>
          <Button variant="secondary" size="sm" iconLeft={<ListTodo className="size-4" />}>Tarefa</Button>
          <Button variant="secondary" size="sm" iconLeft={<FileSignature className="size-4" />}>Contrato</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4" variants={stagger} initial="hidden" animate="visible">
        <motion.div variants={fadeUp}>
          <Stat icon={Users} label="Total de Clientes" value={847} trend={{ value: 12, isPositive: true }} iconBg="bg-blue-50" iconColor="text-blue-600" />
        </motion.div>
        <motion.div variants={fadeUp}>
          <Stat icon={Briefcase} label="Casos Ativos" value={156} trend={{ value: 5, isPositive: true }} iconBg="bg-amber-50" iconColor="text-amber-600" />
        </motion.div>
        <motion.div variants={fadeUp}>
          <Stat icon={DollarSign} label="Receita do Mês" value={formatCurrency(127450)} trend={{ value: 18, isPositive: true }} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
        </motion.div>
        <motion.div variants={fadeUp}>
          <Stat icon={AlertTriangle} label="Faturas Vencidas" value={5} iconBg="bg-red-50" iconColor="text-red-600" />
        </motion.div>
      </motion.div>

      {/* Secondary Stats */}
      <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4" variants={stagger} initial="hidden" animate="visible">
        <motion.div variants={fadeUp}>
          <Stat icon={CheckSquare} label="Tarefas Pendentes" value={23} trend={{ value: 8, isPositive: true }} iconBg="bg-orange-100" iconColor="text-orange-700" />
        </motion.div>
        <motion.div variants={fadeUp}>
          <Stat icon={Calendar} label="Prazos Próximos" value={12} iconBg="bg-purple-100" iconColor="text-purple-600" />
        </motion.div>
        <motion.div variants={fadeUp}>
          <Stat icon={TrendingUp} label="Taxa de Conversão" value="68%" trend={{ value: 4, isPositive: true }} iconBg="bg-indigo-100" iconColor="text-indigo-800" />
        </motion.div>
        <motion.div variants={fadeUp}>
          <Stat icon={MessageSquare} label="Tickets Abertos" value={8} iconBg="bg-gray-100" iconColor="text-gray-600" />
        </motion.div>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Casos por Status" />
          <CardBody>
            <div className="h-[220px] sm:h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={casosPorStatusData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} stroke="#E5E7EB" angle={-45} textAnchor="end" height={70} />
                  <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} stroke="#E5E7EB" />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: 13 }} />
                  <Bar dataKey="value" name="Casos" radius={[4, 4, 0, 0]} fill="#1E63D6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Receita Mensal" />
          <CardBody>
            <div className="h-[220px] sm:h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={receitaMensalData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="recG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1E63D6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#1E63D6" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} stroke="#E5E7EB" />
                  <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} stroke="#E5E7EB" tickFormatter={(v) => `R$ ${(v / 1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: 13 }} formatter={(v: number | undefined) => [formatCurrency(v ?? 0), 'Receita']} />
                  <Area type="monotone" dataKey="value" stroke="#1E63D6" strokeWidth={2} fill="url(#recG)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Bottom columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Prazos */}
        <Card padding="none">
          <CardHeader title="Prazos Críticos" className="px-5 pt-5 pb-3" />
          <ul className="divide-y divide-gray-100">
            {prazosCriticos.map((p) => (
              <li key={p.id} className="px-5 py-3 hover:bg-gray-50/60 transition-colors cursor-pointer">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className={clsx('size-2 rounded-full shrink-0', p.priority === 'danger' ? 'bg-red-500' : p.priority === 'warning' ? 'bg-amber-500' : p.priority === 'info' ? 'bg-blue-500' : 'bg-gray-400')} />
                      <p className="text-sm font-medium text-gray-900 truncate">{p.title}</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5 ml-4">{p.caseName} · {fmtDatePt(p.date)}</p>
                  </div>
                  <Badge variant={p.priority} size="sm">{p.daysLeft}d</Badge>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        {/* Atividades */}
        <Card padding="none">
          <CardHeader title="Atividades Recentes" className="px-5 pt-5 pb-3" />
          <ul className="divide-y divide-gray-100">
            {atividadesRecentes.map((a) => (
              <li key={a.id} className="px-5 py-3 hover:bg-gray-50/60 transition-colors">
                <div className="flex gap-3">
                  <Avatar name={a.avatar} size="sm" className="shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900">{a.action}</p>
                    <p className="text-xs text-gray-500 truncate mt-0.5">{a.detail}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{a.time}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        {/* Tarefas */}
        <Card padding="none">
          <CardHeader title="Tarefas Pendentes" className="px-5 pt-5 pb-3" />
          <ul className="divide-y divide-gray-100">
            {tarefasPendentes.map((t) => (
              <li key={t.id} className="px-5 py-3 hover:bg-gray-50/60 transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <Avatar name={t.assignee} size="sm" className="shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900">{t.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant={priorityVariant[t.priority]} size="sm">{priorityLabel[t.priority]}</Badge>
                      <span className="text-xs text-gray-400">{t.dueDate}</span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
