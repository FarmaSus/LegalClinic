import { useState, useCallback, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
} from '@hello-pangea/dnd';
import {
  LayoutGrid,
  List,
  Plus,
  GripVertical,
  Users,
  TrendingUp,
  Calendar,
  DollarSign,
} from 'lucide-react';
import {
  Button,
  Input,
  Badge,
  Card,
  Modal,
  Avatar,
  SearchInput,
  Select,
  Textarea,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
} from '@/components/ui';
import type { SelectOption } from '@/components/ui';
import { formatDate } from '@/utils/formatters';
import { formatPhone } from '@/utils/formatters';

const LEAD_STATUSES = [
  { id: 'novo_lead', label: 'Novo Lead', color: 'info', borderColor: 'border-t-info' },
  { id: 'contato_feito', label: 'Contato Feito', color: 'indigo', borderColor: 'border-t-[#6366f1]' },
  { id: 'agendado', label: 'Agendado', color: 'purple', borderColor: 'border-t-[#8b5cf6]' },
  { id: 'compareceu', label: 'Compareceu', color: 'warning', borderColor: 'border-t-warning' },
  { id: 'proposta_enviada', label: 'Proposta Enviada', color: 'gold', borderColor: 'border-t-gold' },
  { id: 'fechado', label: 'Fechado', color: 'success', borderColor: 'border-t-success' },
  { id: 'perdido', label: 'Perdido', color: 'danger', borderColor: 'border-t-danger' },
] as const;

type LeadStatusId = (typeof LEAD_STATUSES)[number]['id'];

const ORIGIN_OPTIONS: SelectOption[] = [
  { value: 'Indicação', label: 'Indicação' },
  { value: 'Google Ads', label: 'Google Ads' },
  { value: 'Facebook', label: 'Facebook' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'Orgânico', label: 'Orgânico' },
  { value: 'Site', label: 'Site' },
  { value: 'Outro', label: 'Outro' },
];

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  source: string;
  status: LeadStatusId;
  assignedTo: string;
  createdAt: string;
  potentialValue?: number;
}

const MOCK_LEADS: Lead[] = [
  {
    id: '1',
    name: 'Maria Fernanda Santos',
    phone: '11987654321',
    email: 'maria.santos@email.com',
    source: 'Indicação',
    status: 'novo_lead',
    assignedTo: 'Dr. Carlos Mendes',
    createdAt: '2026-02-25T10:30:00',
    potentialValue: 3500,
  },
  {
    id: '2',
    name: 'João Pedro Oliveira',
    phone: '21976543210',
    email: 'joao.oliveira@email.com',
    source: 'Google Ads',
    status: 'novo_lead',
    assignedTo: 'Dra. Ana Lima',
    createdAt: '2026-02-26T14:15:00',
    potentialValue: 2800,
  },
  {
    id: '3',
    name: 'Ana Carolina Costa',
    phone: '31965432109',
    email: 'ana.costa@email.com',
    source: 'Instagram',
    status: 'contato_feito',
    assignedTo: 'Dr. Carlos Mendes',
    createdAt: '2026-02-24T09:00:00',
    potentialValue: 4200,
  },
  {
    id: '4',
    name: 'Roberto Almeida Silva',
    phone: '41954321098',
    email: 'roberto.silva@email.com',
    source: 'Orgânico',
    status: 'contato_feito',
    assignedTo: 'Dra. Ana Lima',
    createdAt: '2026-02-23T16:45:00',
    potentialValue: 5100,
  },
  {
    id: '5',
    name: 'Patricia Mendes Lima',
    phone: '51943210987',
    email: 'patricia.lima@email.com',
    source: 'Indicação',
    status: 'agendado',
    assignedTo: 'Dr. Carlos Mendes',
    createdAt: '2026-02-22T11:20:00',
    potentialValue: 2900,
  },
  {
    id: '6',
    name: 'Fernando Souza Ribeiro',
    phone: '61932109876',
    email: 'fernando.ribeiro@email.com',
    source: 'Site',
    status: 'agendado',
    assignedTo: 'Dra. Ana Lima',
    createdAt: '2026-02-21T08:30:00',
    potentialValue: 3800,
  },
  {
    id: '7',
    name: 'Camila Rodrigues Ferreira',
    phone: '71921098765',
    email: 'camila.ferreira@email.com',
    source: 'Google Ads',
    status: 'compareceu',
    assignedTo: 'Dr. Carlos Mendes',
    createdAt: '2026-02-20T13:00:00',
    potentialValue: 4500,
  },
  {
    id: '8',
    name: 'Lucas Henrique Martins',
    phone: '81910987654',
    email: 'lucas.martins@email.com',
    source: 'Instagram',
    status: 'compareceu',
    assignedTo: 'Dra. Ana Lima',
    createdAt: '2026-02-19T15:45:00',
    potentialValue: 3200,
  },
  {
    id: '9',
    name: 'Juliana Pereira Alves',
    phone: '11909876543',
    email: 'juliana.alves@email.com',
    source: 'Indicação',
    status: 'proposta_enviada',
    assignedTo: 'Dr. Carlos Mendes',
    createdAt: '2026-02-18T10:10:00',
    potentialValue: 5500,
  },
  {
    id: '10',
    name: 'Ricardo Gomes Barbosa',
    phone: '21998765432',
    email: 'ricardo.barbosa@email.com',
    source: 'Orgânico',
    status: 'proposta_enviada',
    assignedTo: 'Dra. Ana Lima',
    createdAt: '2026-02-17T09:30:00',
    potentialValue: 4100,
  },
  {
    id: '11',
    name: 'Amanda Cristina Nascimento',
    phone: '31987654321',
    email: 'amanda.nascimento@email.com',
    source: 'Google Ads',
    status: 'fechado',
    assignedTo: 'Dr. Carlos Mendes',
    createdAt: '2026-02-15T14:00:00',
    potentialValue: 4800,
  },
  {
    id: '12',
    name: 'Marcos Vinicius Teixeira',
    phone: '41976543210',
    email: 'marcos.teixeira@email.com',
    source: 'Indicação',
    status: 'fechado',
    assignedTo: 'Dra. Ana Lima',
    createdAt: '2026-02-14T11:15:00',
    potentialValue: 3600,
  },
  {
    id: '13',
    name: 'Beatriz Santos Carvalho',
    phone: '51965432109',
    email: 'beatriz.carvalho@email.com',
    source: 'Instagram',
    status: 'perdido',
    assignedTo: 'Dr. Carlos Mendes',
    createdAt: '2026-02-12T16:30:00',
    potentialValue: 2700,
  },
  {
    id: '14',
    name: 'Thiago Augusto Rocha',
    phone: '61954321098',
    email: 'thiago.rocha@email.com',
    source: 'Site',
    status: 'perdido',
    assignedTo: 'Dra. Ana Lima',
    createdAt: '2026-02-10T08:00:00',
    potentialValue: 3300,
  },
];

type SortKey = 'name' | 'phone' | 'email' | 'source' | 'status' | 'assignedTo' | 'createdAt';
type SortDir = 'asc' | 'desc';

const ITEMS_PER_PAGE = 5;

const pageVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, staggerChildren: 0.05 },
  },
  exit: { opacity: 0, y: -8 },
};

export function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>('createdAt');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [currentPage, setCurrentPage] = useState(1);

  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    origem: '',
    observacoes: '',
  });

  const filteredLeads = useMemo(() => {
    if (!searchQuery.trim()) return leads;
    const q = searchQuery.toLowerCase();
    return leads.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.source.toLowerCase().includes(q) ||
        l.assignedTo.toLowerCase().includes(q)
    );
  }, [leads, searchQuery]);

  const leadsByStatus = useMemo(() => {
    const map = new Map<LeadStatusId, Lead[]>();
    for (const status of LEAD_STATUSES) {
      map.set(status.id, []);
    }
    for (const lead of filteredLeads) {
      const list = map.get(lead.status) ?? [];
      list.push(lead);
      map.set(lead.status, list);
    }
    return map;
  }, [filteredLeads]);

  const sortedLeads = useMemo(() => {
    return [...filteredLeads].sort((a, b) => {
      let aVal: string | number = '';
      let bVal: string | number = '';
      switch (sortKey) {
        case 'name':
          aVal = a.name;
          bVal = b.name;
          break;
        case 'phone':
          aVal = a.phone;
          bVal = b.phone;
          break;
        case 'email':
          aVal = a.email;
          bVal = b.email;
          break;
        case 'source':
          aVal = a.source;
          bVal = b.source;
          break;
        case 'status':
          aVal = a.status;
          bVal = b.status;
          break;
        case 'assignedTo':
          aVal = a.assignedTo;
          bVal = b.assignedTo;
          break;
        case 'createdAt':
          aVal = new Date(a.createdAt).getTime();
          bVal = new Date(b.createdAt).getTime();
          break;
      }
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        const cmp = aVal.localeCompare(bVal);
        return sortDir === 'asc' ? cmp : -cmp;
      }
      const cmp = (aVal as number) - (bVal as number);
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filteredLeads, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedLeads.length / ITEMS_PER_PAGE));
  const paginatedLeads = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return sortedLeads.slice(start, start + ITEMS_PER_PAGE);
  }, [sortedLeads, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(1);
  }, [currentPage, totalPages]);

  const stats = useMemo(() => {
    const total = leads.length;
    const fechados = leads.filter((l) => l.status === 'fechado').length;
    const taxaConversao = total > 0 ? Math.round((fechados / total) * 100) : 0;
    const fev2026 = leads.filter((l) => {
      const d = new Date(l.createdAt);
      return d.getMonth() === 1 && d.getFullYear() === 2026;
    }).length;
    const valorPotencial = leads
      .filter((l) => l.status !== 'perdido' && l.potentialValue)
      .reduce((s, l) => s + (l.potentialValue ?? 0), 0);

    return {
      total,
      taxaConversao,
      leadsEsteMes: fev2026,
      valorPotencial,
    };
  }, [leads]);

  const handleDragEnd = useCallback((result: DropResult) => {
    if (!result.destination) return;
    const { draggableId, destination } = result;
    const newStatus = destination.droppableId as LeadStatusId;
    setLeads((prev) =>
      prev.map((l) => (l.id === draggableId ? { ...l, status: newStatus } : l))
    );
  }, []);

  const handleSort = useCallback((key: SortKey) => {
    setSortKey((k) => {
      if (k === key) {
        setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
        return k;
      }
      setSortDir('asc');
      return key;
    });
  }, []);

  const handleSaveLead = useCallback(() => {
    if (!formData.nome.trim()) return;
    const newLead: Lead = {
      id: String(Date.now()),
      name: formData.nome.trim(),
      phone: formData.telefone.trim(),
      email: formData.email.trim(),
      source: formData.origem || 'Outro',
      status: 'novo_lead',
      assignedTo: 'Dr. Carlos Mendes',
      createdAt: new Date().toISOString(),
    };
    setLeads((prev) => [newLead, ...prev]);
    setFormData({ nome: '', telefone: '', email: '', origem: '', observacoes: '' });
    setIsModalOpen(false);
  }, [formData]);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setFormData({ nome: '', telefone: '', email: '', origem: '', observacoes: '' });
  }, []);

  const SortHeader = ({
    label,
    sortKey: key,
  }: {
    label: string;
    sortKey: SortKey;
  }) => (
    <button
      type="button"
      onClick={() => handleSort(key)}
      className="flex items-center gap-1 text-xs font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-700 transition-colors"
    >
      {label}
      {sortKey === key && (
        <span className="text-[#1E63D6] text-xs">
          {sortDir === 'asc' ? '↑' : '↓'}
        </span>
      )}
    </button>
  );

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Stats Bar */}
      <motion.div
        variants={pageVariants}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Card className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200/80 shadow-sm">
          <div className="size-12 rounded-xl bg-blue-50 flex items-center justify-center">
            <Users className="size-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total de leads</p>
            <p className="text-xl font-bold text-gray-900">{stats.total}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200/80 shadow-sm">
          <div className="size-12 rounded-xl bg-emerald-50 flex items-center justify-center">
            <TrendingUp className="size-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Taxa de conversão</p>
            <p className="text-xl font-bold text-gray-900">{stats.taxaConversao}%</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200/80 shadow-sm">
          <div className="size-12 rounded-xl bg-blue-50 flex items-center justify-center">
            <Calendar className="size-6 text-[#1E63D6]" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Leads este mês</p>
            <p className="text-xl font-bold text-gray-900">{stats.leadsEsteMes}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200/80 shadow-sm">
          <div className="size-12 rounded-xl bg-amber-50 flex items-center justify-center">
            <DollarSign className="size-6 text-amber-700" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Valor potencial</p>
            <p className="text-xl font-bold text-gray-900">
              R$ {stats.valorPotencial.toLocaleString('pt-BR')}
            </p>
          </div>
        </Card>
      </motion.div>

      {/* Header */}
      <motion.div
        variants={pageVariants}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Funil Comercial
            <span className="ml-2 text-lg font-normal text-gray-500">
              ({filteredLeads.length} leads)
            </span>
          </h1>
          <div className="flex items-center gap-2 p-1 rounded-lg bg-gray-50 border border-gray-200 w-fit">
            <button
              type="button"
              onClick={() => setViewMode('kanban')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'kanban'
                  ? 'bg-[#1E63D6] text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <LayoutGrid className="size-4" />
              Kanban
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-[#1E63D6] text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <List className="size-4" />
              Lista
            </button>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="w-full sm:w-64">
            <SearchInput
              onChange={setSearchQuery}
              placeholder="Buscar leads..."
            />
          </div>
          <Button
            variant="primary"
            iconLeft={<Plus className="size-4" />}
            onClick={() => setIsModalOpen(true)}
            className="bg-[#1E63D6] hover:bg-[#1550B0]"
          >
            Novo Lead
          </Button>
        </div>
      </motion.div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {viewMode === 'kanban' ? (
          <motion.div
            key="kanban"
            variants={pageVariants}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.25 }}
            className="overflow-x-auto pb-4 -mx-1"
          >
            <DragDropContext onDragEnd={handleDragEnd}>
              <div className="flex gap-4 min-w-max">
                {LEAD_STATUSES.map((col) => (
                  <div
                    key={col.id}
                    className="flex-shrink-0 w-64 sm:w-72 flex flex-col rounded-xl border border-gray-200 bg-gray-50/50 overflow-hidden"
                  >
                    <div
                      className={`px-4 py-3 border-t-4 ${col.borderColor} bg-white flex items-center justify-between`}
                    >
                      <span className="font-semibold text-gray-900">{col.label}</span>
                      <Badge variant="default" size="sm">
                        {leadsByStatus.get(col.id)?.length ?? 0}
                      </Badge>
                    </div>
                    <Droppable droppableId={col.id}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.droppableProps}
                          className={`flex-1 min-h-[200px] p-3 space-y-3 transition-colors ${
                            snapshot.isDraggingOver ? 'bg-blue-50/50' : ''
                          }`}
                        >
                          {(leadsByStatus.get(col.id) ?? []).map((lead, idx) => (
                            <Draggable
                              key={lead.id}
                              draggableId={lead.id}
                              index={idx}
                            >
                              {(provided, snapshot) => (
                                <motion.div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  layout
                                  initial={false}
                                  animate={{
                                    boxShadow: snapshot.isDragging
                                      ? '0 12px 24px -8px rgba(0,0,0,0.2)'
                                      : '0 1px 3px 0 rgba(0,0,0,0.08)',
                                    scale: snapshot.isDragging ? 1.02 : 1,
                                  }}
                                  className="group bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
                                >
                                  <div
                                    {...provided.dragHandleProps}
                                    className="flex items-start gap-3"
                                  >
                                    <div className="mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing shrink-0">
                                      <GripVertical className="size-4 text-gray-500" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="font-medium text-gray-900 truncate">
                                        {lead.name}
                                      </p>
                                      <p className="text-sm text-gray-500 mt-0.5">
                                        {formatPhone(lead.phone)}
                                      </p>
                                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                                        <Badge variant="info" size="sm">
                                          {lead.source}
                                        </Badge>
                                        <span className="text-xs text-gray-500">
                                          {formatDate(lead.createdAt)}
                                        </span>
                                      </div>
                                      <div className="mt-2 flex items-center justify-between">
                                        <Avatar
                                          name={lead.assignedTo}
                                          size="sm"
                                          className="shrink-0"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </Draggable>
                          ))}
                          {provided.placeholder}
                        </div>
                      )}
                    </Droppable>
                  </div>
                ))}
              </div>
            </DragDropContext>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            variants={pageVariants}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
          >
            <Card padding="none" className="bg-white rounded-xl border border-gray-200/80 shadow-sm">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableCell header>
                      <SortHeader label="Nome" sortKey="name" />
                    </TableCell>
                    <TableCell header>
                      <SortHeader label="Telefone" sortKey="phone" />
                    </TableCell>
                    <TableCell header>
                      <SortHeader label="E-mail" sortKey="email" />
                    </TableCell>
                    <TableCell header>
                      <SortHeader label="Origem" sortKey="source" />
                    </TableCell>
                    <TableCell header>
                      <SortHeader label="Status" sortKey="status" />
                    </TableCell>
                    <TableCell header>
                      <SortHeader label="Responsável" sortKey="assignedTo" />
                    </TableCell>
                    <TableCell header>
                      <SortHeader label="Data" sortKey="createdAt" />
                    </TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedLeads.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell>
                        <span className="font-medium text-gray-900">{lead.name}</span>
                      </TableCell>
                      <TableCell className="text-sm text-gray-700">
                        {formatPhone(lead.phone)}
                      </TableCell>
                      <TableCell className="text-sm text-gray-700">
                        {lead.email}
                      </TableCell>
                      <TableCell>
                        <Badge variant="info" size="sm">
                          {lead.source}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            lead.status === 'fechado'
                              ? 'success'
                              : lead.status === 'perdido'
                                ? 'danger'
                                : lead.status === 'proposta_enviada'
                                  ? 'gold'
                                  : 'default'
                          }
                          size="sm"
                        >
                          {LEAD_STATUSES.find((s) => s.id === lead.status)?.label ?? lead.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar name={lead.assignedTo} size="sm" />
                          <span className="text-sm text-gray-700">
                            {lead.assignedTo}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-gray-700">
                        {formatDate(lead.createdAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <TablePagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Novo Lead Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Novo Lead"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={handleSaveLead}
              disabled={!formData.nome.trim()}
              className="bg-[#1E63D6] hover:bg-[#1550B0]"
            >
              Salvar
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Nome"
            value={formData.nome}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, nome: e.target.value }))
            }
            placeholder="Nome completo"
            required
          />
          <Input
            label="Telefone"
            type="tel"
            value={formData.telefone}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, telefone: e.target.value }))
            }
            placeholder="(11) 99999-9999"
          />
          <Input
            label="E-mail"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, email: e.target.value }))
            }
            placeholder="email@exemplo.com"
          />
          <Select
            label="Origem"
            options={ORIGIN_OPTIONS}
            value={formData.origem}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, origem: e.target.value }))
            }
            placeholder="Selecione a origem"
          />
          <Textarea
            label="Observações"
            value={formData.observacoes}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, observacoes: e.target.value }))
            }
            placeholder="Observações adicionais..."
            rows={3}
          />
        </div>
      </Modal>
    </motion.div>
  );
}
