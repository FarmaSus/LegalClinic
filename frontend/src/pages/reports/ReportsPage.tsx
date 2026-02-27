import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileDown,
  Briefcase,
  CheckCircle2,
  XCircle,
  Clock,
  Target,
  Users,
  TrendingUp,
  DollarSign,
  Percent,
  Activity,
  UserPlus,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  Select,
  Tabs,
  Stat,
} from '@/components/ui';
import { formatCurrency } from '@/utils/formatters';

const PERIOD_OPTIONS = [
  { value: '1m', label: 'Último Mês' },
  { value: '3m', label: 'Últimos 3 Meses' },
  { value: '6m', label: 'Últimos 6 Meses' },
  { value: '1y', label: 'Último Ano' },
];

// Operacional data
const CASOS_POR_STATUS_DATA = [
  { name: 'Triagem', value: 12 },
  { name: 'Documentação', value: 28 },
  { name: 'Elaboração', value: 34 },
  { name: 'Revisão', value: 18 },
  { name: 'Protocolado', value: 24 },
  { name: 'Em Andamento', value: 22 },
  { name: 'Aguardando Cliente', value: 10 },
  { name: 'Em Audiência', value: 8 },
  { name: 'Recursos', value: 5 },
  { name: 'Encerrado', value: 15 },
];

const CASOS_POR_AREA_DATA = [
  { name: 'Família', value: 42, fill: '#1E63D6' },
  { name: 'Trabalhista', value: 38, fill: '#D4AF37' },
  { name: 'Cível', value: 28, fill: '#0B2A5B' },
  { name: 'Previdenciário', value: 22, fill: '#10B981' },
  { name: 'Consumidor', value: 12, fill: '#3B82F6' },
  { name: 'Criminal', value: 8, fill: '#F59E0B' },
  { name: 'Tributário', value: 4, fill: '#8B5CF6' },
  { name: 'Outros', value: 2, fill: '#EC4899' },
];

const CASOS_POR_RESPONSAVEL_DATA = [
  { name: 'Dr. Carlos Mendes', value: 48 },
  { name: 'Dra. Ana Lima', value: 42 },
  { name: 'Dr. Roberto Silva', value: 38 },
  { name: 'Dra. Fernanda Costa', value: 28 },
];

const PRAZOS_CUMPRIDOS_VS_VENCIDOS_DATA = [
  { month: 'Set', cumpridos: 142, vencidos: 8 },
  { month: 'Out', cumpridos: 138, vencidos: 12 },
  { month: 'Nov', cumpridos: 145, vencidos: 11 },
  { month: 'Dez', cumpridos: 132, vencidos: 15 },
  { month: 'Jan', cumpridos: 148, vencidos: 9 },
  { month: 'Fev', cumpridos: 147, vencidos: 9 },
];

// Comercial data
const LEADS_POR_CANAL_DATA = [
  { name: 'Indicação', value: 68, fill: '#1E63D6' },
  { name: 'Google Ads', value: 52, fill: '#D4AF37' },
  { name: 'Instagram', value: 45, fill: '#10B981' },
  { name: 'Facebook', value: 32, fill: '#3B82F6' },
  { name: 'Orgânico', value: 24, fill: '#F59E0B' },
  { name: 'Site', value: 13, fill: '#8B5CF6' },
];

const CONVERSAO_POR_ETAPA_DATA = [
  { name: 'Novo', value: 234 },
  { name: 'Contato', value: 198 },
  { name: 'Agendado', value: 156 },
  { name: 'Compareceu', value: 112 },
  { name: 'Proposta', value: 82 },
  { name: 'Fechado', value: 159 },
];

const LEADS_POR_MES_DATA = [
  { name: 'Set', value: 38 },
  { name: 'Out', value: 42 },
  { name: 'Nov', value: 35 },
  { name: 'Dez', value: 28 },
  { name: 'Jan', value: 49 },
  { name: 'Fev', value: 42 },
];

const MOTIVOS_DE_PERDA_DATA = [
  { name: 'Valor alto', value: 28 },
  { name: 'Sem retorno', value: 22 },
  { name: 'Concorrência', value: 18 },
  { name: 'Desistência', value: 12 },
  { name: 'Outro', value: 8 },
];

// Financeiro data
const RECEITA_MENSAL_DATA = [
  { name: 'Set', value: 98500 },
  { name: 'Out', value: 112000 },
  { name: 'Nov', value: 128000 },
  { name: 'Dez', value: 95000 },
  { name: 'Jan', value: 118000 },
  { name: 'Fev', value: 127450 },
];

const RECEITA_POR_TIPO_DATA = [
  { name: 'Família', value: 285000, fill: '#1E63D6' },
  { name: 'Trabalhista', value: 198000, fill: '#D4AF37' },
  { name: 'Cível', value: 245000, fill: '#0B2A5B' },
  { name: 'Previdenciário', value: 89200, fill: '#10B981' },
  { name: 'Consumidor', value: 76340, fill: '#3B82F6' },
];

const RECEBIMENTOS_VS_INADIMPLENCIA_DATA = [
  { month: 'Set', recebido: 98500, inadimplente: 4200 },
  { month: 'Out', recebido: 108000, inadimplente: 4000 },
  { month: 'Nov', recebido: 124000, inadimplente: 4000 },
  { month: 'Dez', recebido: 91000, inadimplente: 4000 },
  { month: 'Jan', recebido: 115000, inadimplente: 3000 },
  { month: 'Fev', recebido: 103650, inadimplente: 23800 },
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

const tooltipStyle = {
  borderRadius: '8px',
  border: '1px solid #E8ECF3',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
};

export function ReportsPage() {
  const [period, setPeriod] = useState('6m');
  const [activeTab, setActiveTab] = useState('operacional');

  const tabs = [
    { id: 'operacional', label: 'Operacional', icon: Briefcase },
    { id: 'comercial', label: 'Comercial', icon: Users },
    { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <motion.h1 variants={itemVariants} className="text-2xl font-bold text-gray-900">
          Relatórios
        </motion.h1>
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <Select
            options={PERIOD_OPTIONS}
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="w-full sm:w-48"
            selectClassName="border-gray-200"
          />
          <div className="flex gap-2">
            <Button
              variant="secondary"
              iconLeft={<FileDown className="size-4" />}
              onClick={() => {}}
            >
              Exportar PDF
            </Button>
            <Button
              variant="secondary"
              iconLeft={<FileDown className="size-4" />}
              onClick={() => {}}
            >
              Exportar Excel
            </Button>
          </div>
        </motion.div>
      </motion.div>

      <Tabs tabs={tabs} activeTabId={activeTab} onTabChange={setActiveTab}>
        <AnimatePresence mode="wait">
          {activeTab === 'operacional' && (
            <motion.div
              key="operacional"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* KPIs */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Stat icon={Briefcase} label="Casos Ativos" value={156} />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <div className="flex items-start gap-4 p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
                    <div className="shrink-0 rounded-lg bg-emerald-50 p-3">
                      <CheckCircle2 className="size-6 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Prazos Cumpridos</p>
                      <p className="mt-1 text-2xl font-semibold text-emerald-600">94%</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <div className="flex items-start gap-4 p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
                    <div className="shrink-0 rounded-lg bg-red-50 p-3">
                      <XCircle className="size-6 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Prazos Vencidos</p>
                      <p className="mt-1 text-2xl font-semibold text-red-600">6%</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Stat icon={Clock} label="SLA Médio" value="3.2 dias" />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Stat icon={Target} label="Tempo Médio de Resolução" value="45 dias" />
                </motion.div>
              </motion.div>

              {/* Charts row 1 */}
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Card className="h-[280px] sm:h-[380px] flex flex-col">
                    <CardHeader title="Casos por Status" />
                    <CardBody className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={CASOS_POR_STATUS_DATA}
                          layout="vertical"
                          margin={{ top: 8, right: 8, left: 80, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                          <XAxis type="number" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                          <YAxis
                            type="category"
                            dataKey="name"
                            tick={{ fontSize: 11 }}
                            stroke="#9CA3AF"
                            width={75}
                          />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(value: number | undefined) => [value ?? 0, 'Casos']}
                          />
                          <Bar dataKey="value" name="Casos" fill="#1E63D6" radius={[0, 4, 4, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Card className="h-[280px] sm:h-[380px] flex flex-col">
                    <CardHeader title="Casos por Área" />
                    <CardBody className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={CASOS_POR_AREA_DATA}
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
                            {CASOS_POR_AREA_DATA.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(value: number | undefined) => [value ?? 0, 'Casos']}
                          />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                </motion.div>
              </motion.div>

              {/* Charts row 2 */}
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Card className="h-[280px] sm:h-[380px] flex flex-col">
                    <CardHeader title="Casos por Responsável" />
                    <CardBody className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={CASOS_POR_RESPONSAVEL_DATA}
                          margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                          <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#9CA3AF" />
                          <YAxis tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(value: number | undefined) => [value ?? 0, 'Casos']}
                          />
                          <Bar dataKey="value" name="Casos" fill="#1E63D6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Card className="h-[280px] sm:h-[380px] flex flex-col">
                    <CardHeader title="Prazos Cumpridos vs Vencidos" />
                    <CardBody className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={PRAZOS_CUMPRIDOS_VS_VENCIDOS_DATA}
                          margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                          <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                          <YAxis tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                          <Tooltip contentStyle={tooltipStyle} />
                          <Legend />
                          <Bar dataKey="cumpridos" name="Cumpridos" fill="#10B981" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="vencidos" name="Vencidos" fill="#EF4444" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                </motion.div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'comercial' && (
            <motion.div
              key="comercial"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* KPIs */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Stat icon={Users} label="Total de Leads" value={234} />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Stat
                    icon={Percent}
                    label="Taxa de Conversão"
                    value="68%"
                    trend={{ value: 4, isPositive: true }}
                  />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Stat icon={UserPlus} label="Leads Este Mês" value={42} />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Stat icon={DollarSign} label="Ticket Médio" value={formatCurrency(8950)} />
                </motion.div>
              </motion.div>

              {/* Charts row 1 */}
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Card className="h-[280px] sm:h-[380px] flex flex-col">
                    <CardHeader title="Leads por Canal" />
                    <CardBody className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={LEADS_POR_CANAL_DATA}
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
                            {LEADS_POR_CANAL_DATA.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(value: number | undefined) => [value ?? 0, 'Leads']}
                          />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Card className="h-[280px] sm:h-[380px] flex flex-col">
                    <CardHeader title="Conversão por Etapa" />
                    <CardBody className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={CONVERSAO_POR_ETAPA_DATA}
                          layout="vertical"
                          margin={{ top: 8, right: 8, left: 70, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                          <XAxis type="number" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                          <YAxis
                            type="category"
                            dataKey="name"
                            tick={{ fontSize: 11 }}
                            stroke="#9CA3AF"
                            width={65}
                          />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(value: number | undefined) => [value ?? 0, 'Leads']}
                          />
                          <Bar dataKey="value" name="Leads" fill="#1E63D6" radius={[0, 4, 4, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                </motion.div>
              </motion.div>

              {/* Charts row 2 */}
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Card className="h-[280px] sm:h-[380px] flex flex-col">
                    <CardHeader title="Leads por Mês" />
                    <CardBody className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={LEADS_POR_MES_DATA}
                          margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                          <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                          <YAxis tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(value: number | undefined) => [value ?? 0, 'Leads']}
                          />
                          <Bar dataKey="value" name="Leads" fill="#1E63D6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Card className="h-[280px] sm:h-[380px] flex flex-col">
                    <CardHeader title="Motivos de Perda" />
                    <CardBody className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={MOTIVOS_DE_PERDA_DATA}
                          layout="vertical"
                          margin={{ top: 8, right: 8, left: 80, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                          <XAxis type="number" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                          <YAxis
                            type="category"
                            dataKey="name"
                            tick={{ fontSize: 11 }}
                            stroke="#9CA3AF"
                            width={75}
                          />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(value: number | undefined) => [value ?? 0, 'Leads']}
                          />
                          <Bar dataKey="value" name="Leads" fill="#EF4444" radius={[0, 4, 4, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                </motion.div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'financeiro' && (
            <motion.div
              key="financeiro"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* KPIs */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Stat
                    icon={DollarSign}
                    label="Receita Mês"
                    value={formatCurrency(127450)}
                    trend={{ value: 18, isPositive: true }}
                  />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Stat icon={TrendingUp} label="Receita Ano" value={formatCurrency(892340)} />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <div className="flex items-start gap-4 p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
                    <div className="shrink-0 rounded-lg bg-red-50 p-3">
                      <DollarSign className="size-6 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Inadimplência</p>
                      <p className="mt-1 text-2xl font-semibold text-red-600">
                        {formatCurrency(23800)}
                      </p>
                    </div>
                  </div>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Stat icon={Target} label="LTV Médio" value={formatCurrency(15200)} />
                </motion.div>
              </motion.div>

              {/* Charts row 1 */}
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Card className="h-[280px] sm:h-[380px] flex flex-col">
                    <CardHeader title="Receita Mensal" />
                    <CardBody className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={RECEITA_MENSAL_DATA}
                          margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="receitaReportGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#1E63D6" stopOpacity={0.4} />
                              <stop offset="100%" stopColor="#1E63D6" stopOpacity={0.05} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                          <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                          <YAxis
                            tick={{ fontSize: 11 }}
                            stroke="#9CA3AF"
                            tickFormatter={(v) => `R$ ${(v / 1000).toFixed(0)}k`}
                          />
                          <Tooltip
                            contentStyle={tooltipStyle}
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
                            fill="url(#receitaReportGradient)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Card className="h-[280px] sm:h-[380px] flex flex-col">
                    <CardHeader title="Receita por Tipo de Serviço" />
                    <CardBody className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={RECEITA_POR_TIPO_DATA}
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
                            {RECEITA_POR_TIPO_DATA.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={tooltipStyle}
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

              {/* Chart full width */}
              <motion.div variants={containerVariants} initial="hidden" animate="visible">
                <motion.div variants={itemVariants}>
                    <Card className="h-[280px] sm:h-[380px] flex flex-col">
                    <CardHeader title="Recebimentos vs Inadimplência" />
                    <CardBody className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={RECEBIMENTOS_VS_INADIMPLENCIA_DATA}
                          margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                          <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                          <YAxis
                            tick={{ fontSize: 11 }}
                            stroke="#9CA3AF"
                            tickFormatter={(v) => `R$ ${(v / 1000).toFixed(0)}k`}
                          />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(value: number | undefined) => [
                              formatCurrency(value ?? 0),
                              '',
                            ]}
                          />
                          <Legend />
                          <Bar
                            dataKey="recebido"
                            name="Recebido"
                            fill="#10B981"
                            stackId="a"
                            radius={[4, 4, 0, 0]}
                          />
                          <Bar
                            dataKey="inadimplente"
                            name="Inadimplente"
                            fill="#EF4444"
                            stackId="a"
                            radius={[4, 4, 0, 0]}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                </motion.div>
              </motion.div>

              {/* Relatórios Rápidos */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                <motion.h3 variants={itemVariants} className="text-lg font-semibold text-gray-900">
                  Relatórios Rápidos
                </motion.h3>
                <motion.div
                  variants={itemVariants}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                >
                  <Card className="hover:shadow-md transition-shadow">
                    <CardBody className="flex flex-col items-center text-center gap-3">
                      <div className="rounded-lg bg-blue-50 p-4">
                        <Briefcase className="size-8 text-[#1E63D6]" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Relatório de Casos</p>
                        <p className="text-sm text-gray-500 mt-0.5">
                          Resumo completo dos casos
                        </p>
                      </div>
                      <Button variant="primary" size="sm" fullWidth>
                        Gerar
                      </Button>
                    </CardBody>
                  </Card>
                  <Card className="hover:shadow-md transition-shadow">
                    <CardBody className="flex flex-col items-center text-center gap-3">
                      <div className="rounded-lg bg-amber-50 p-4">
                        <DollarSign className="size-8 text-amber-700" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Relatório Financeiro</p>
                        <p className="text-sm text-gray-500 mt-0.5">
                          Receitas e inadimplência
                        </p>
                      </div>
                      <Button variant="primary" size="sm" fullWidth>
                        Gerar
                      </Button>
                    </CardBody>
                  </Card>
                  <Card className="hover:shadow-md transition-shadow">
                    <CardBody className="flex flex-col items-center text-center gap-3">
                      <div className="rounded-lg bg-emerald-50 p-4">
                        <Activity className="size-8 text-emerald-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Relatório de Produtividade</p>
                        <p className="text-sm text-gray-500 mt-0.5">
                          Métricas por responsável
                        </p>
                      </div>
                      <Button variant="primary" size="sm" fullWidth>
                        Gerar
                      </Button>
                    </CardBody>
                  </Card>
                  <Card className="hover:shadow-md transition-shadow">
                    <CardBody className="flex flex-col items-center text-center gap-3">
                      <div className="rounded-lg bg-blue-50 p-4">
                        <UserPlus className="size-8 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Relatório de Leads</p>
                        <p className="text-sm text-gray-500 mt-0.5">
                          Conversão e canais
                        </p>
                      </div>
                      <Button variant="primary" size="sm" fullWidth>
                        Gerar
                      </Button>
                    </CardBody>
                  </Card>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Tabs>
    </motion.div>
  );
}
