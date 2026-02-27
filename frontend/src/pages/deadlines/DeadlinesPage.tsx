import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Plus,
  Gavel,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  List,
  Mic2,
  Clock,
  MapPin,
  Users,
  FileText,
} from 'lucide-react';
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
  isBefore,
  startOfDay,
  parseISO,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  Button,
  Badge,
  Card,
  Modal,
  Tabs,
  Stat,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  Input,
  Select,
  DatePicker,
  Textarea,
} from '@/components/ui';
import type { SelectOption } from '@/components/ui';

type DeadlineType = 'Processual' | 'Interno' | 'Audiência';
type Priority = 'urgent' | 'high' | 'medium' | 'low';

interface Deadline {
  id: string;
  title: string;
  type: DeadlineType;
  caseId: string;
  caseName: string;
  date: string;
  time: string;
  location?: string;
  priority: Priority;
  responsible: string;
  status: 'completed' | 'pending';
  notes?: string;
}

const DEADLINE_TYPES: SelectOption[] = [
  { value: 'Processual', label: 'Processual' },
  { value: 'Interno', label: 'Interno' },
  { value: 'Audiência', label: 'Audiência' },
];

const PRIORITY_OPTIONS: SelectOption[] = [
  { value: 'urgent', label: 'Urgente' },
  { value: 'high', label: 'Alta' },
  { value: 'medium', label: 'Média' },
  { value: 'low', label: 'Baixa' },
];

const CASE_OPTIONS: SelectOption[] = [
  { value: '1', label: 'Silva vs. Indústria XYZ' },
  { value: '2', label: 'Santos - Pensão Alimentícia' },
  { value: '3', label: 'Oliveira - Rescisão Trabalhista' },
  { value: '4', label: 'Costa - Aposentadoria' },
  { value: '5', label: 'Lima - FGTS' },
  { value: '6', label: 'Pereira - Danos Morais' },
  { value: '7', label: 'Almeida - Despejo' },
];

const MOCK_DEADLINES: Deadline[] = [
  {
    id: '1',
    title: 'Contestação - Silva',
    type: 'Processual',
    caseId: '1',
    caseName: 'Silva vs. Indústria XYZ',
    date: '2026-02-25',
    time: '14:00',
    priority: 'urgent',
    responsible: 'Dr. Carlos Mendes',
    status: 'completed',
    notes: 'Prazo para contestação da réplica.',
  },
  {
    id: '2',
    title: 'Audiência de Conciliação',
    type: 'Audiência',
    caseId: '2',
    caseName: 'Santos - Pensão Alimentícia',
    date: '2026-02-27',
    time: '09:00',
    location: 'Sala 3 - Fórum Central',
    priority: 'urgent',
    responsible: 'Dra. Ana Lima',
    status: 'pending',
    notes: 'Link: meet.jus.br/santos-123',
  },
  {
    id: '3',
    title: 'Reunião interna - Oliveira',
    type: 'Interno',
    caseId: '3',
    caseName: 'Oliveira - Rescisão',
    date: '2026-02-27',
    time: '15:30',
    location: 'Escritório - Sala 2',
    priority: 'high',
    responsible: 'João Silva',
    status: 'pending',
  },
  {
    id: '4',
    title: 'Petição de juntada',
    type: 'Processual',
    caseId: '4',
    caseName: 'Costa - Aposentadoria',
    date: '2026-02-28',
    time: '23:59',
    priority: 'urgent',
    responsible: 'Dr. Carlos Mendes',
    status: 'pending',
  },
  {
    id: '5',
    title: 'Audiência de Instrução',
    type: 'Audiência',
    caseId: '5',
    caseName: 'Lima - FGTS',
    date: '2026-03-02',
    time: '10:00',
    location: 'TRT 2ª Região',
    priority: 'high',
    responsible: 'Dra. Ana Lima',
    status: 'pending',
  },
  {
    id: '6',
    title: 'Memorial descritivo',
    type: 'Processual',
    caseId: '6',
    caseName: 'Pereira - Danos Morais',
    date: '2026-03-05',
    time: '23:59',
    priority: 'medium',
    responsible: 'Maria Santos',
    status: 'pending',
  },
  {
    id: '7',
    title: 'Reunião com cliente',
    type: 'Interno',
    caseId: '7',
    caseName: 'Almeida - Despejo',
    date: '2026-03-06',
    time: '11:00',
    location: 'Escritório',
    priority: 'medium',
    responsible: 'João Silva',
    status: 'pending',
  },
  {
    id: '8',
    title: 'Recurso de apelação',
    type: 'Processual',
    caseId: '1',
    caseName: 'Silva vs. Indústria XYZ',
    date: '2026-03-10',
    time: '23:59',
    priority: 'high',
    responsible: 'Dr. Carlos Mendes',
    status: 'pending',
  },
  {
    id: '9',
    title: 'Audiência de Mediação',
    type: 'Audiência',
    caseId: '2',
    caseName: 'Santos - Pensão Alimentícia',
    date: '2026-03-12',
    time: '14:00',
    location: 'Vara de Família',
    priority: 'medium',
    responsible: 'Dra. Ana Lima',
    status: 'pending',
  },
  {
    id: '10',
    title: 'Laudo pericial',
    type: 'Processual',
    caseId: '5',
    caseName: 'Lima - FGTS',
    date: '2026-03-15',
    time: '23:59',
    priority: 'low',
    responsible: 'Maria Santos',
    status: 'pending',
  },
  {
    id: '11',
    title: 'Audiência de Julgamento',
    type: 'Audiência',
    caseId: '3',
    caseName: 'Oliveira - Rescisão',
    date: '2026-03-18',
    time: '09:30',
    location: 'TRT 3ª Região',
    priority: 'high',
    responsible: 'Dr. Carlos Mendes',
    status: 'pending',
  },
  {
    id: '12',
    title: 'Documentação complementar',
    type: 'Interno',
    caseId: '4',
    caseName: 'Costa - Aposentadoria',
    date: '2026-03-20',
    time: '17:00',
    priority: 'low',
    responsible: 'João Silva',
    status: 'pending',
  },
  {
    id: '13',
    title: 'Alegações finais',
    type: 'Processual',
    caseId: '6',
    caseName: 'Pereira - Danos Morais',
    date: '2026-03-22',
    time: '23:59',
    priority: 'medium',
    responsible: 'Dra. Ana Lima',
    status: 'pending',
  },
  {
    id: '14',
    title: 'Prazo vencido - teste',
    type: 'Processual',
    caseId: '7',
    caseName: 'Almeida - Despejo',
    date: '2026-02-20',
    time: '23:59',
    priority: 'urgent',
    responsible: 'Dr. Carlos Mendes',
    status: 'pending',
  },
  {
    id: '15',
    title: 'Sessão de conciliação',
    type: 'Audiência',
    caseId: '2',
    caseName: 'Santos - Pensão Alimentícia',
    date: '2026-03-25',
    time: '10:00',
    location: 'Fórum - Sala de Conciliação',
    priority: 'medium',
    responsible: 'Dra. Ana Lima',
    status: 'pending',
  },
];

const priorityDotColor: Record<Priority, string> = {
  urgent: 'bg-red-500',
  high: 'bg-amber-500',
  medium: 'bg-blue-500',
  low: 'bg-gray-100',
};

const typeBadgeVariant: Record<DeadlineType, 'info' | 'default' | 'gold'> = {
  Processual: 'info',
  Interno: 'default',
  Audiência: 'gold',
};

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.05 * i },
  }),
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function DeadlinesPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [activeTab, setActiveTab] = useState('calendario');
  const [deadlines, setDeadlines] = useState(MOCK_DEADLINES);
  const [isNewDeadlineOpen, setIsNewDeadlineOpen] = useState(false);
  const [listFilters, setListFilters] = useState({
    type: '',
    priority: '',
    status: '',
  });
  const [sortBy, setSortBy] = useState<'date' | 'priority'>('date');

  const today = startOfDay(new Date());

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
    return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  }, [currentMonth]);

  const deadlinesByDate = useMemo(() => {
    const map = new Map<string, Deadline[]>();
    deadlines.forEach((d) => {
      const key = d.date;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(d);
    });
    return map;
  }, [deadlines]);

  const selectedDayEvents = useMemo(() => {
    if (!selectedDate) return [];
    const key = format(selectedDate, 'yyyy-MM-dd');
    return deadlinesByDate.get(key) ?? [];
  }, [selectedDate, deadlinesByDate]);

  const stats = useMemo(() => {
    const todayKey = format(today, 'yyyy-MM-dd');
    const todayCount = deadlinesByDate.get(todayKey)?.filter((d) => d.status === 'pending').length ?? 0;

    const next7End = new Date(today);
    next7End.setDate(next7End.getDate() + 7);
    const interval = eachDayOfInterval({ start: today, end: next7End });
    const next7Count = interval.reduce((acc, d) => {
      const key = format(d, 'yyyy-MM-dd');
      if (isSameDay(d, today)) return acc;
      return acc + (deadlinesByDate.get(key)?.filter((dd) => dd.status === 'pending').length ?? 0);
    }, 0);

    let overdueCount = 0;
    deadlines.forEach((d) => {
      if (d.status === 'pending' && isBefore(parseISO(d.date), today)) overdueCount++;
    });

    const hearings = deadlines.filter((d) => d.type === 'Audiência' && d.status === 'pending');
    const futureHearings = hearings.filter((d) => !isBefore(parseISO(d.date), today));

    return {
      today: todayCount,
      next7: next7Count,
      overdue: overdueCount,
      hearings: futureHearings.length,
    };
  }, [deadlines, deadlinesByDate, today]);

  const filteredList = useMemo(() => {
    let result = [...deadlines];
    if (listFilters.type) result = result.filter((d) => d.type === listFilters.type);
    if (listFilters.priority) result = result.filter((d) => d.priority === listFilters.priority);
    if (listFilters.status) {
      result = result.filter((d) => d.status === listFilters.status);
    }
    result.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      const pOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
      return pOrder[a.priority] - pOrder[b.priority];
    });
    return result;
  }, [deadlines, listFilters, sortBy]);

  const hearingsList = useMemo(() => {
    return deadlines
      .filter((d) => d.type === 'Audiência')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [deadlines]);

  const handleAddDeadline = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const newDeadline: Deadline = {
      id: String(deadlines.length + 1),
      title: formData.get('title') as string,
      type: formData.get('type') as DeadlineType,
      caseId: formData.get('case') as string,
      caseName: CASE_OPTIONS.find((c) => c.value === formData.get('case'))?.label ?? '',
      date: formData.get('date') as string,
      time: formData.get('time') as string,
      location: (formData.get('location') as string) || undefined,
      priority: formData.get('priority') as Priority,
      responsible: formData.get('responsible') as string,
      status: 'pending',
      notes: (formData.get('notes') as string) || undefined,
    };
    setDeadlines((prev) => [...prev, newDeadline]);
    setIsNewDeadlineOpen(false);
    form.reset();
  };

  const tabs = [
    { id: 'calendario', label: 'Calendário', icon: CalendarDays },
    { id: 'lista', label: 'Lista', icon: List },
    { id: 'audiencias', label: 'Audiências', icon: Mic2 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <h1 className="text-2xl font-bold text-gray-900">Prazos & Agenda</h1>
        <div className="flex gap-2">
          <Button
            variant="primary"
            iconLeft={<Plus className="size-4" />}
            onClick={() => setIsNewDeadlineOpen(true)}
          >
            Novo Prazo
          </Button>
          <Button
            variant="gold"
            iconLeft={<Gavel className="size-4" />}
            onClick={() => {
              setIsNewDeadlineOpen(true);
              // Could pre-fill type as Audiência
            }}
          >
            Nova Audiência
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <Stat
            icon={Calendar}
            label="Prazos Hoje"
            value={stats.today}
            className={stats.today > 0 ? 'ring-2 ring-amber-500 ring-offset-2' : ''}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Stat
            icon={Clock}
            label="Próximos 7 Dias"
            value={stats.next7}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <div
            className={
              stats.overdue > 0
                ? 'flex items-start gap-4 p-6 rounded-xl border border-red-300 bg-red-50/50 shadow-sm'
                : 'flex items-start gap-4 p-6 rounded-xl bg-white border border-gray-200/80 shadow-sm'
            }
          >
            <div className="shrink-0 rounded-lg bg-amber-50 p-3">
              <FileText className={`size-6 ${stats.overdue > 0 ? 'text-red-600' : 'text-amber-700'}`} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-500">Vencidos</p>
              <p className={`mt-1 text-2xl font-semibold ${stats.overdue > 0 ? 'text-red-600' : 'text-gray-900'}`}>
                {stats.overdue}
              </p>
            </div>
          </div>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Stat
            icon={Mic2}
            label="Audiências Agendadas"
            value={stats.hearings}
          />
        </motion.div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Tabs
          tabs={tabs.map((t) => ({ id: t.id, label: t.label, icon: t.icon }))}
          activeTabId={activeTab}
          onTabChange={setActiveTab}
        >
          <AnimatePresence mode="wait">
            {activeTab === 'calendario' && (
              <motion.div
                key="calendario"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col lg:flex-row gap-6 mt-4"
              >
                <Card className="flex-1 overflow-hidden" padding="none">
                  <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setCurrentMonth((m) => subMonths(m, 1))}
                        className="p-2 rounded-lg hover:bg-gray-50 transition-colors text-gray-900"
                      >
                        <ChevronLeft className="size-5" />
                      </button>
                      <h2 className="text-lg font-semibold text-gray-900 min-w-[180px] text-center">
                        {format(currentMonth, 'MMMM yyyy', { locale: ptBR })}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setCurrentMonth((m) => addMonths(m, 1))}
                        className="p-2 rounded-lg hover:bg-gray-50 transition-colors text-gray-900"
                      >
                        <ChevronRight className="size-5" />
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {WEEKDAYS.map((day) => (
                        <div
                          key={day}
                          className="text-center text-xs font-medium text-gray-500 py-2"
                        >
                          {day}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {calendarDays.map((day) => {
                        const key = format(day, 'yyyy-MM-dd');
                        const dayEvents = deadlinesByDate.get(key) ?? [];
                        const pendingEvents = dayEvents.filter((e) => e.status === 'pending');
                        const isSelected = selectedDate && isSameDay(day, selectedDate);
                        const isCurrentMonth = isSameMonth(day, currentMonth);
                        const isTodayDate = isToday(day);

                        return (
                          <motion.button
                            key={key}
                            type="button"
                            onClick={() => setSelectedDate(day)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`
                              min-h-[56px] sm:min-h-[72px] p-2 rounded-xl border transition-all
                              flex flex-col items-center gap-1
                              ${!isCurrentMonth ? 'text-gray-400 bg-gray-50/50' : 'text-gray-900'}
                              ${isTodayDate ? 'border-[#1E63D6] bg-blue-50 font-semibold' : 'border-transparent hover:border-gray-200'}
                              ${isSelected ? 'ring-2 ring-[#1E63D6] ring-offset-2 bg-blue-50/50' : ''}
                            `}
                          >
                            <span className="text-sm">{format(day, 'd')}</span>
                            <div className="flex gap-0.5 flex-wrap justify-center">
                              {pendingEvents.slice(0, 3).map((e) => (
                                <span
                                  key={e.id}
                                  className={`w-1.5 h-1.5 rounded-full ${priorityDotColor[e.priority]}`}
                                  title={e.title}
                                />
                              ))}
                              {pendingEvents.length > 3 && (
                                <span className="text-[10px] text-gray-500">+{pendingEvents.length - 3}</span>
                              )}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </Card>

                {/* Side panel - selected day events */}
                <Card className="lg:w-80 shrink-0" padding="none">
                  <div className="p-4 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-900">
                      {selectedDate
                        ? format(selectedDate, "d 'de' MMMM", { locale: ptBR })
                        : 'Selecione um dia'}
                    </h3>
                  </div>
                  <div className="p-4 max-h-[300px] sm:max-h-[400px] overflow-y-auto space-y-3">
                    {selectedDate ? (
                      selectedDayEvents.length > 0 ? (
                        selectedDayEvents.map((event) => (
                          <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-3 rounded-lg bg-gray-50/50 border border-gray-200"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-medium text-gray-900 text-sm">{event.title}</p>
                              <Badge variant={typeBadgeVariant[event.type]} size="sm">
                                {event.type}
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">{event.caseName}</p>
                            <p className="text-xs text-gray-600 mt-0.5">
                              {event.time} • {event.responsible}
                            </p>
                            {event.status === 'completed' && (
                              <Badge variant="success" size="sm" className="mt-2">
                                Concluído
                              </Badge>
                            )}
                          </motion.div>
                        ))
                      ) : (
                        <p className="text-sm text-gray-500 text-center py-8">
                          Nenhum prazo ou audiência neste dia.
                        </p>
                      )
                    ) : (
                      <p className="text-sm text-gray-500 text-center py-8">
                        Clique em um dia no calendário para ver os eventos.
                      </p>
                    )}
                  </div>
                </Card>
              </motion.div>
            )}

            {activeTab === 'lista' && (
              <motion.div
                key="lista"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="mt-4 space-y-4"
              >
                <div className="flex flex-wrap gap-3">
                  <Select
                    options={[
                      { value: '', label: 'Todos os tipos' },
                      ...DEADLINE_TYPES.map((t) => ({ value: t.value, label: t.label })),
                    ]}
                    value={listFilters.type}
                    onChange={(e) => setListFilters((f) => ({ ...f, type: e.target.value }))}
                    className="w-40"
                  />
                  <Select
                    options={[
                      { value: '', label: 'Todas prioridades' },
                      ...PRIORITY_OPTIONS,
                    ]}
                    value={listFilters.priority}
                    onChange={(e) => setListFilters((f) => ({ ...f, priority: e.target.value }))}
                    className="w-40"
                  />
                  <Select
                    options={[
                      { value: '', label: 'Todos status' },
                      { value: 'pending', label: 'Pendente' },
                      { value: 'completed', label: 'Concluído' },
                    ]}
                    value={listFilters.status}
                    onChange={(e) => setListFilters((f) => ({ ...f, status: e.target.value }))}
                    className="w-40"
                  />
                  <Select
                    options={[
                      { value: 'date', label: 'Ordenar por data' },
                      { value: 'priority', label: 'Ordenar por prioridade' },
                    ]}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'date' | 'priority')}
                    className="w-44"
                  />
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableCell header>Prazo</TableCell>
                      <TableCell header>Caso</TableCell>
                      <TableCell header>Tipo</TableCell>
                      <TableCell header>Data/Hora</TableCell>
                      <TableCell header>Responsável</TableCell>
                      <TableCell header>Prioridade</TableCell>
                      <TableCell header>Status</TableCell>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredList.map((d) => {
                      const isOverdue =
                        d.status === 'pending' && isBefore(parseISO(d.date), today);
                      return (
                        <TableRow
                          key={d.id}
                          className={isOverdue ? 'bg-red-50/50' : ''}
                        >
                          <TableCell>
                            <span className={isOverdue ? 'font-semibold text-red-600' : ''}>
                              {d.title}
                            </span>
                          </TableCell>
                          <TableCell>{d.caseName}</TableCell>
                          <TableCell>
                            <Badge variant={typeBadgeVariant[d.type]} size="sm">
                              {d.type}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <span className={isOverdue ? 'text-red-600 font-medium' : ''}>
                              {format(parseISO(d.date), 'dd/MM/yyyy')} {d.time}
                            </span>
                          </TableCell>
                          <TableCell>{d.responsible}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                d.priority === 'urgent'
                                  ? 'danger'
                                  : d.priority === 'high'
                                    ? 'warning'
                                    : d.priority === 'medium'
                                      ? 'info'
                                      : 'default'
                              }
                              size="sm"
                            >
                              {d.priority === 'urgent'
                                ? 'Urgente'
                                : d.priority === 'high'
                                  ? 'Alta'
                                  : d.priority === 'medium'
                                    ? 'Média'
                                    : 'Baixa'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={d.status === 'completed' ? 'success' : 'warning'}
                              size="sm"
                            >
                              {d.status === 'completed' ? 'Concluído' : 'Pendente'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </motion.div>
            )}

            {activeTab === 'audiencias' && (
              <motion.div
                key="audiencias"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="mt-4 grid gap-4"
              >
                {hearingsList.map((h) => {
                  const isPast = isBefore(parseISO(h.date), today);
                  return (
                    <motion.div
                      key={h.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={isPast ? 'opacity-60' : ''}
                    >
                      <Card
                        className={`transition-shadow hover:shadow-md ${
                          isPast ? 'bg-gray-50/50' : ''
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                          <div className="flex items-center gap-3 shrink-0">
                            <div
                              className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center ${
                                isPast ? 'bg-gray-100' : 'bg-amber-50'
                              }`}
                            >
                              <span className="text-xs font-medium text-gray-500">
                                {format(parseISO(h.date), 'MMM', { locale: ptBR })}
                              </span>
                              <span className="text-xl font-bold text-amber-700">
                                {format(parseISO(h.date), 'd')}
                              </span>
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{h.time}</p>
                              <p className="text-sm text-gray-500">
                                {format(parseISO(h.date), 'EEEE', { locale: ptBR })}
                              </p>
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-900">{h.caseName}</h4>
                            <p className="text-sm text-gray-600 mt-1">{h.title}</p>
                            {h.location && (
                              <p className="flex items-center gap-1.5 mt-2 text-sm text-gray-500">
                                <MapPin className="size-4 shrink-0" />
                                {h.location}
                              </p>
                            )}
                            <p className="flex items-center gap-1.5 mt-1 text-sm text-gray-500">
                              <Users className="size-4 shrink-0" />
                              {h.responsible}
                            </p>
                            {h.notes && (
                              <p className="mt-2 text-xs text-gray-500 truncate">{h.notes}</p>
                            )}
                          </div>
                          <Badge
                            variant={isPast ? 'default' : 'gold'}
                            size="sm"
                            className="shrink-0"
                          >
                            {isPast ? 'Realizada' : 'Agendada'}
                          </Badge>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </Tabs>
      </motion.div>

      {/* Novo Prazo Modal */}
      <Modal
        isOpen={isNewDeadlineOpen}
        onClose={() => setIsNewDeadlineOpen(false)}
        title="Novo Prazo"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsNewDeadlineOpen(false)}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              type="submit"
              form="new-deadline-form"
            >
              Salvar
            </Button>
          </>
        }
      >
        <form id="new-deadline-form" onSubmit={handleAddDeadline} className="space-y-4">
          <Input label="Título" name="title" required placeholder="Ex: Contestação" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Tipo"
              name="type"
              options={DEADLINE_TYPES}
              required
            />
            <Select
              label="Caso"
              name="case"
              options={CASE_OPTIONS}
              placeholder="Selecione o caso"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DatePicker label="Data" name="date" required />
            <Input label="Horário" name="time" type="time" required />
          </div>
          <Input
            label="Local/Link"
            name="location"
            placeholder="Sala, endereço ou link da reunião"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Prioridade"
              name="priority"
              options={PRIORITY_OPTIONS}
              required
            />
            <Input
              label="Responsável"
              name="responsible"
              required
              placeholder="Nome do responsável"
            />
          </div>
          <Textarea label="Observações" name="notes" rows={3} />
        </form>
      </Modal>
    </div>
  );
}
