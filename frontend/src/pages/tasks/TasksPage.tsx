import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckSquare,
  Plus,
  MoreVertical,
  Check,
  Pencil,
  Trash2,
  Calendar,
  AlertCircle,
} from 'lucide-react';
import { isBefore, parseISO, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  Button,
  Badge,
  Card,
  Modal,
  Input,
  SearchInput,
  Select,
  DatePicker,
  Textarea,
  Avatar,
  DropdownMenu,
} from '@/components/ui';
import type { SelectOption } from '@/components/ui';

type TaskStatus = 'pending' | 'in_progress' | 'completed';
type Priority = 'low' | 'medium' | 'high' | 'urgent';

interface Task {
  id: string;
  title: string;
  description: string;
  caseId?: string;
  caseName?: string;
  clientId?: string;
  clientName?: string;
  assignedTo: string;
  assignedToId: string;
  priority: Priority;
  dueDate: string;
  status: TaskStatus;
  attachmentsNote?: string;
}

const PRIORITY_OPTIONS: SelectOption[] = [
  { value: 'urgent', label: 'Urgente' },
  { value: 'high', label: 'Alta' },
  { value: 'medium', label: 'Média' },
  { value: 'low', label: 'Baixa' },
];

const STATUS_OPTIONS: SelectOption[] = [
  { value: 'pending', label: 'Pendente' },
  { value: 'in_progress', label: 'Em Andamento' },
  { value: 'completed', label: 'Concluída' },
];

const CASE_OPTIONS: SelectOption[] = [
  { value: '', label: 'Nenhum caso' },
  { value: '1', label: 'Silva vs. Indústria XYZ' },
  { value: '2', label: 'Santos - Pensão Alimentícia' },
  { value: '3', label: 'Oliveira - Rescisão Trabalhista' },
  { value: '4', label: 'Costa - Aposentadoria' },
  { value: '5', label: 'Lima - FGTS' },
  { value: '6', label: 'Pereira - Danos Morais' },
];

const CLIENT_OPTIONS: SelectOption[] = [
  { value: '1', label: 'João Silva' },
  { value: '2', label: 'Maria Santos' },
  { value: '3', label: 'Pedro Oliveira' },
  { value: '4', label: 'Ana Costa' },
  { value: '5', label: 'Carlos Lima' },
];

const ASSIGNEE_OPTIONS: SelectOption[] = [
  { value: '1', label: 'Dr. Carlos Mendes' },
  { value: '2', label: 'Dra. Ana Lima' },
  { value: '3', label: 'João Silva' },
  { value: '4', label: 'Maria Santos' },
];

const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Revisar contrato de prestação de serviços',
    description:
      'Revisar todas as cláusulas do contrato de prestação de serviços do caso Silva. Verificar conformidade com o Código de Defesa do Consumidor e legislação trabalhista aplicável.',
    caseId: '1',
    caseName: 'Silva vs. Indústria XYZ',
    clientId: '1',
    clientName: 'João Silva',
    assignedTo: 'Dr. Carlos Mendes',
    assignedToId: '1',
    priority: 'urgent',
    dueDate: '2026-02-26',
    status: 'in_progress',
    attachmentsNote: 'Contrato_v1.pdf anexado',
  },
  {
    id: '2',
    title: 'Elaborar petição inicial - Pensão alimentícia',
    description:
      'Elaborar petição inicial para ação de alimentos. Incluir pedido liminar e documentação comprobatória de rendimentos.',
    caseId: '2',
    caseName: 'Santos - Pensão Alimentícia',
    clientId: '2',
    clientName: 'Maria Santos',
    assignedTo: 'Dra. Ana Lima',
    assignedToId: '2',
    priority: 'high',
    dueDate: '2026-03-01',
    status: 'pending',
  },
  {
    id: '3',
    title: 'Enviar documentação complementar ao cliente',
    description:
      'Preparar e enviar via e-mail a documentação solicitada pelo cliente Oliveira. Incluir procuração e comprovantes de residência.',
    caseId: '3',
    caseName: 'Oliveira - Rescisão Trabalhista',
    clientId: '3',
    clientName: 'Pedro Oliveira',
    assignedTo: 'João Silva',
    assignedToId: '3',
    priority: 'medium',
    dueDate: '2026-03-02',
    status: 'pending',
  },
  {
    id: '4',
    title: 'Atualizar status do caso no sistema',
    description: 'Atualizar o status do caso Costa para "Em análise documental" e registrar as próximas etapas.',
    caseId: '4',
    caseName: 'Costa - Aposentadoria',
    clientId: '4',
    clientName: 'Ana Costa',
    assignedTo: 'Maria Santos',
    assignedToId: '4',
    priority: 'low',
    dueDate: '2026-03-03',
    status: 'pending',
  },
  {
    id: '5',
    title: 'Preparar alegações finais - FGTS',
    description:
      'Redigir alegações finais para o caso Lima. Consolidar toda a documentação e jurisprudência utilizada durante a instrução.',
    caseId: '5',
    caseName: 'Lima - FGTS',
    clientId: '5',
    clientName: 'Carlos Lima',
    assignedTo: 'Dr. Carlos Mendes',
    assignedToId: '1',
    priority: 'high',
    dueDate: '2026-03-05',
    status: 'pending',
  },
  {
    id: '6',
    title: 'Agendar audiência de conciliação',
    description:
      'Entrar em contato com a secretaria da vara para agendar audiência de conciliação no caso Pereira.',
    caseId: '6',
    caseName: 'Pereira - Danos Morais',
    assignedTo: 'João Silva',
    assignedToId: '3',
    priority: 'medium',
    dueDate: '2026-03-06',
    status: 'in_progress',
  },
  {
    id: '7',
    title: 'Organizar arquivo físico do caso Almeida',
    description:
      'Organizar toda a documentação física do caso em pastas numeradas e atualizar o índice de documentos.',
    assignedTo: 'Maria Santos',
    assignedToId: '4',
    priority: 'low',
    dueDate: '2026-03-08',
    status: 'pending',
  },
  {
    id: '8',
    title: 'Tarefa atrasada - Contatar INSS',
    description:
      'Entrar em contato com o INSS para verificar o andamento do benefício de aposentadoria do cliente Costa.',
    caseId: '4',
    caseName: 'Costa - Aposentadoria',
    clientId: '4',
    clientName: 'Ana Costa',
    assignedTo: 'Dra. Ana Lima',
    assignedToId: '2',
    priority: 'urgent',
    dueDate: '2026-02-20',
    status: 'pending',
  },
  {
    id: '9',
    title: 'Revisar minuta de acordo',
    description:
      'Revisar a minuta de acordo extrajudicial preparada para o caso Santos. Verificar valores e condições.',
    caseId: '2',
    caseName: 'Santos - Pensão Alimentícia',
    clientId: '2',
    clientName: 'Maria Santos',
    assignedTo: 'Dr. Carlos Mendes',
    assignedToId: '1',
    priority: 'high',
    dueDate: '2026-02-28',
    status: 'completed',
  },
  {
    id: '10',
    title: 'Enviar parecer ao cliente',
    description:
      'Preparar e enviar parecer jurídico ao cliente Silva sobre as possibilidades de recurso na ação.',
    caseId: '1',
    caseName: 'Silva vs. Indústria XYZ',
    clientId: '1',
    clientName: 'João Silva',
    assignedTo: 'Dra. Ana Lima',
    assignedToId: '2',
    priority: 'medium',
    dueDate: '2026-03-10',
    status: 'completed',
  },
  {
    id: '11',
    title: 'Pesquisar jurisprudência - Danos morais',
    description:
      'Pesquisar jurisprudência atualizada sobre danos morais em acidentes de trabalho para fundamentar a petição.',
    caseId: '6',
    caseName: 'Pereira - Danos Morais',
    assignedTo: 'Maria Santos',
    assignedToId: '4',
    priority: 'medium',
    dueDate: '2026-03-12',
    status: 'pending',
  },
  {
    id: '12',
    title: 'Preparar documentação para audiência',
    description:
      'Organizar toda a documentação necessária para a audiência do caso Oliveira. Incluir cópias e originais.',
    caseId: '3',
    caseName: 'Oliveira - Rescisão Trabalhista',
    clientId: '3',
    clientName: 'Pedro Oliveira',
    assignedTo: 'João Silva',
    assignedToId: '3',
    priority: 'high',
    dueDate: '2026-03-15',
    status: 'pending',
  },
  {
    id: '13',
    title: 'Atualizar planilha de custas',
    description:
      'Atualizar a planilha de custas processuais do escritório com os valores gastos no mês de fevereiro.',
    assignedTo: 'Maria Santos',
    assignedToId: '4',
    priority: 'low',
    dueDate: '2026-03-18',
    status: 'pending',
  },
  {
    id: '14',
    title: 'Tarefa concluída - Protocolo de petição',
    description: 'Protocolo de contestação realizado com sucesso no caso Silva.',
    caseId: '1',
    caseName: 'Silva vs. Indústria XYZ',
    assignedTo: 'Dr. Carlos Mendes',
    assignedToId: '1',
    priority: 'urgent',
    dueDate: '2026-02-25',
    status: 'completed',
  },
  {
    id: '15',
    title: 'Solicitar certidões ao cartório',
    description:
      'Solicitar certidões de nascimento e casamento dos envolvidos no caso Santos para instruir a petição.',
    caseId: '2',
    caseName: 'Santos - Pensão Alimentícia',
    assignedTo: 'João Silva',
    assignedToId: '3',
    priority: 'medium',
    dueDate: '2026-03-20',
    status: 'pending',
  },
];

const priorityBadgeVariant: Record<Priority, 'danger' | 'warning' | 'info' | 'default'> = {
  urgent: 'danger',
  high: 'warning',
  medium: 'info',
  low: 'default',
};

const priorityLabel: Record<Priority, string> = {
  urgent: 'Urgente',
  high: 'Alta',
  medium: 'Média',
  low: 'Baixa',
};

const statusLabel: Record<TaskStatus, string> = {
  pending: 'Pendente',
  in_progress: 'Em Andamento',
  completed: 'Concluída',
};

const statusBadgeVariant: Record<TaskStatus, 'warning' | 'info' | 'success'> = {
  pending: 'warning',
  in_progress: 'info',
  completed: 'success',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.03 * i },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function TasksPage() {
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [isNewTaskOpen, setIsNewTaskOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'mine' | 'all' | 'team'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    priority: '',
    status: '',
    case: '',
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const stats = useMemo(() => {
    const total = tasks.length;
    const pending = tasks.filter((t) => t.status === 'pending').length;
    const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const overdue = tasks.filter(
      (t) => t.status !== 'completed' && isBefore(parseISO(t.dueDate), today)
    ).length;

    return { total, pending, inProgress, completed, overdue };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (viewMode === 'mine') {
      result = result.filter((t) => t.assignedToId === '1');
    } else if (viewMode === 'team') {
      result = result;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.caseName?.toLowerCase().includes(q) ||
          t.assignedTo.toLowerCase().includes(q)
      );
    }

    if (filters.priority) {
      result = result.filter((t) => t.priority === filters.priority);
    }
    if (filters.status) {
      result = result.filter((t) => t.status === filters.status);
    }
    if (filters.case) {
      result = result.filter((t) => t.caseId === filters.case);
    }

    return result;
  }, [tasks, viewMode, searchQuery, filters]);

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const assigneeId = formData.get('assignedTo') as string;
    const assignee = ASSIGNEE_OPTIONS.find((a) => a.value === assigneeId)?.label ?? '';

    const newTask: Task = {
      id: String(tasks.length + 1),
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      caseId: (formData.get('case') as string) || undefined,
      caseName: formData.get('case')
        ? CASE_OPTIONS.find((c) => c.value === formData.get('case'))?.label
        : undefined,
      clientId: (formData.get('client') as string) || undefined,
      clientName: formData.get('client')
        ? CLIENT_OPTIONS.find((c) => c.value === formData.get('client'))?.label
        : undefined,
      assignedTo: assignee,
      assignedToId: assigneeId,
      priority: formData.get('priority') as Priority,
      dueDate: formData.get('dueDate') as string,
      status: 'pending',
      attachmentsNote: (formData.get('attachments') as string) || undefined,
    };

    setTasks((prev) => [...prev, newTask]);
    setIsNewTaskOpen(false);
    form.reset();
  };

  const handleCompleteTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: 'completed' as TaskStatus } : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <h1 className="text-2xl font-bold text-gray-900">Tarefas</h1>
        <Button
          variant="primary"
          iconLeft={<Plus className="size-4" />}
          onClick={() => setIsNewTaskOpen(true)}
        >
          Nova Tarefa
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={cardVariants}>
          <div className="flex items-start gap-4 p-6 rounded-xl bg-white border border-gray-200/80 shadow-sm">
            <div className="shrink-0 rounded-lg bg-amber-50 p-3">
              <CheckSquare className="size-6 text-amber-700" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-500">Total</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </motion.div>
        <motion.div variants={cardVariants}>
          <div className="flex items-start gap-4 p-6 rounded-xl bg-white border border-gray-200/80 shadow-sm ring-2 ring-amber-500 ring-offset-2">
            <div className="shrink-0 rounded-lg bg-amber-50 p-3">
              <CheckSquare className="size-6 text-amber-700" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-500">Pendentes</p>
              <p className="mt-1 text-2xl font-semibold text-amber-700">{stats.pending}</p>
            </div>
          </div>
        </motion.div>
        <motion.div variants={cardVariants}>
          <div className="flex items-start gap-4 p-6 rounded-xl bg-white border border-gray-200/80 shadow-sm ring-2 ring-[#1E63D6] ring-offset-2">
            <div className="shrink-0 rounded-lg bg-blue-50 p-3">
              <CheckSquare className="size-6 text-[#1E63D6]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-500">Em Andamento</p>
              <p className="mt-1 text-2xl font-semibold text-[#1E63D6]">{stats.inProgress}</p>
            </div>
          </div>
        </motion.div>
        <motion.div variants={cardVariants}>
          <div className="flex items-start gap-4 p-6 rounded-xl bg-white border border-gray-200/80 shadow-sm">
            <div className="shrink-0 rounded-lg bg-emerald-50 p-3">
              <CheckSquare className="size-6 text-emerald-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-500">Concluídas</p>
              <p className="mt-1 text-2xl font-semibold text-emerald-600">{stats.completed}</p>
            </div>
          </div>
        </motion.div>
        <motion.div variants={cardVariants}>
          <div
            className={
              stats.overdue > 0
                ? 'flex items-start gap-4 p-6 rounded-xl border border-red-300 bg-red-50/50 shadow-sm'
                : 'flex items-start gap-4 p-6 rounded-xl bg-white border border-gray-200/80 shadow-sm'
            }
          >
            <div className="shrink-0 rounded-lg bg-amber-50 p-3">
              <AlertCircle className={`size-6 ${stats.overdue > 0 ? 'text-red-600' : 'text-amber-700'}`} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-500">Atrasadas</p>
              <p className={`mt-1 text-2xl font-semibold ${stats.overdue > 0 ? 'text-red-600' : 'text-gray-900'}`}>
                {stats.overdue}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* View toggle & Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="space-y-4"
      >
        <div className="flex flex-wrap gap-2">
          {(['mine', 'all', 'team'] as const).map((mode) => (
            <Button
              key={mode}
              variant={viewMode === mode ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setViewMode(mode)}
            >
              {mode === 'mine'
                ? 'Minhas Tarefas'
                : mode === 'all'
                  ? 'Todas as Tarefas'
                  : 'Por Equipe'}
            </Button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <SearchInput
            placeholder="Buscar tarefas..."
            onChange={setSearchQuery}
            className="sm:max-w-xs"
          />
          <Select
            options={[
              { value: '', label: 'Todas prioridades' },
              ...PRIORITY_OPTIONS,
            ]}
            value={filters.priority}
            onChange={(e) => setFilters((f) => ({ ...f, priority: e.target.value }))}
            className="w-full sm:w-40"
          />
          <Select
            options={[
              { value: '', label: 'Todos status' },
              ...STATUS_OPTIONS,
            ]}
            value={filters.status}
            onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
            className="w-full sm:w-40"
          />
          <Select
            options={CASE_OPTIONS}
            value={filters.case}
            onChange={(e) => setFilters((f) => ({ ...f, case: e.target.value }))}
            className="w-full sm:w-48"
          />
        </div>
      </motion.div>

      {/* Task Cards */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence mode="popLayout">
          {filteredTasks.map((task) => {
            const isOverdue =
              task.status !== 'completed' && isBefore(parseISO(task.dueDate), today);

            return (
              <motion.div
                key={task.id}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.95 }}
                className="group"
              >
                <Card
                  className="h-full transition-all duration-200 hover:shadow-lg hover:border-blue-300/50"
                  padding="md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 group-hover:text-[#1E63D6] transition-colors">
                        {task.title}
                      </h3>
                      {task.caseName && (
                        <p className="text-sm text-gray-500 mt-1 truncate">{task.caseName}</p>
                      )}
                    </div>
                    <DropdownMenu
                      align="right"
                      trigger={
                        <button
                          type="button"
                          className="p-1.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors sm:opacity-0 sm:group-hover:opacity-100"
                        >
                          <MoreVertical className="size-4" />
                        </button>
                      }
                      items={[
                        {
                          id: 'complete',
                          label: 'Concluir',
                          icon: <Check className="size-4" />,
                          onClick: () => handleCompleteTask(task.id),
                          disabled: task.status === 'completed',
                        },
                        {
                          id: 'edit',
                          label: 'Editar',
                          icon: <Pencil className="size-4" />,
                          onClick: () => {},
                        },
                        {
                          id: 'delete',
                          label: 'Excluir',
                          icon: <Trash2 className="size-4" />,
                          onClick: () => handleDeleteTask(task.id),
                          danger: true,
                        },
                      ]}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    <Badge variant={priorityBadgeVariant[task.priority]} size="sm">
                      {priorityLabel[task.priority]}
                    </Badge>
                    <Badge variant={statusBadgeVariant[task.status]} size="sm">
                      {statusLabel[task.status]}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <Avatar name={task.assignedTo} size="sm" />
                    <span className="text-sm text-gray-600">{task.assignedTo}</span>
                  </div>

                  <div className="flex items-center gap-1.5 mt-2">
                    <Calendar className={`size-4 shrink-0 ${isOverdue ? 'text-red-600' : 'text-gray-500'}`} />
                    <span className={`text-sm ${isOverdue ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
                      {format(parseISO(task.dueDate), "d 'de' MMM, yyyy", { locale: ptBR })}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mt-3 line-clamp-2">
                    {truncateText(task.description, 120)}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {filteredTasks.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 text-gray-500"
        >
          <CheckSquare className="size-12 mx-auto mb-4 opacity-50" />
          <p className="font-medium">Nenhuma tarefa encontrada</p>
          <p className="text-sm mt-1">
            Tente ajustar os filtros ou crie uma nova tarefa.
          </p>
        </motion.div>
      )}

      {/* Nova Tarefa Modal */}
      <Modal
        isOpen={isNewTaskOpen}
        onClose={() => setIsNewTaskOpen(false)}
        title="Nova Tarefa"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsNewTaskOpen(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit" form="new-task-form">
              Salvar
            </Button>
          </>
        }
      >
        <form id="new-task-form" onSubmit={handleAddTask} className="space-y-4">
          <Input label="Título" name="title" required placeholder="Ex: Elaborar petição inicial" />
          <Textarea
            label="Descrição"
            name="description"
            rows={4}
            placeholder="Descreva os detalhes da tarefa..."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Caso"
              name="case"
              options={CASE_OPTIONS}
              placeholder="Selecione o caso (opcional)"
            />
            <Select
              label="Cliente"
              name="client"
              options={CLIENT_OPTIONS}
              placeholder="Selecione o cliente (opcional)"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Responsável"
              name="assignedTo"
              options={ASSIGNEE_OPTIONS}
              required
            />
            <Select
              label="Prioridade"
              name="priority"
              options={PRIORITY_OPTIONS}
              required
            />
          </div>
          <DatePicker label="Data de vencimento" name="dueDate" required />
          <Input
            label="Anexos (observação)"
            name="attachments"
            placeholder="Ex: Documentos anexados ao sistema"
          />
        </form>
      </Modal>
    </div>
  );
}
