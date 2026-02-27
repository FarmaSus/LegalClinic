import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  FileSignature,
  File,
  Plus,
  LayoutGrid,
  List,
  MoreVertical,
  Eye,
  Download,
  FilePlus,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  Button,
  SearchInput,
  Badge,
  Card,
  Modal,
  Input,
  Select,
  Textarea,
  Stat,
  DropdownMenu,
} from '@/components/ui';
import { formatDate } from '@/utils/formatters';
import type { Document } from '@/types';

type DocumentCategory =
  | 'procuration'
  | 'contract'
  | 'petition'
  | 'decision'
  | 'receipt'
  | 'proof'
  | 'other';

const CATEGORY_LABELS: Record<DocumentCategory, string> = {
  procuration: 'Procuração',
  contract: 'Contrato',
  petition: 'Petição',
  decision: 'Decisão',
  receipt: 'Comprovante',
  proof: 'Prova',
  other: 'Outro',
};

const CATEGORY_BADGE_VARIANTS: Record<
  DocumentCategory,
  'default' | 'success' | 'warning' | 'danger' | 'info' | 'gold'
> = {
  procuration: 'info',
  contract: 'gold',
  petition: 'warning',
  decision: 'success',
  receipt: 'default',
  proof: 'danger',
  other: 'default',
};

const CATEGORY_ICON_COLORS: Record<DocumentCategory, string> = {
  procuration: 'text-blue-600 bg-blue-50',
  contract: 'text-amber-700 bg-amber-50',
  petition: 'text-amber-600 bg-amber-50',
  decision: 'text-emerald-600 bg-emerald-50',
  receipt: 'text-gray-600 bg-gray-100',
  proof: 'text-red-600 bg-red-50',
  other: 'text-gray-500 bg-gray-100',
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getDocumentIcon(category: DocumentCategory) {
  switch (category) {
    case 'petition':
      return FileText;
    case 'contract':
    case 'procuration':
      return FileSignature;
    default:
      return File;
  }
}

const CATEGORY_OPTIONS = [
  { value: '', label: 'Todas as categorias' },
  ...(Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
    value,
    label,
  })) as { value: string; label: string }[]),
];

const CLIENT_OPTIONS = [
  { value: '', label: 'Todos os clientes' },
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
  { value: '', label: 'Todos os casos' },
  { value: 'case-1', label: 'Despejo por Falta de Pagamento' },
  { value: 'case-2', label: 'Divórcio Consensual' },
  { value: 'case-3', label: 'Reclamação - Horas Extras' },
  { value: 'case-4', label: 'Indenização por Produto Defeituoso' },
  { value: 'case-5', label: 'Aposentadoria por Idade' },
  { value: 'case-6', label: 'Revisão de Pensão Alimentícia' },
  { value: 'case-7', label: 'Contrato de Compra e Venda' },
  { value: 'case-8', label: 'Ação de Cobrança' },
  { value: 'case-12', label: 'Ação de Guarda - Alteração' },
];

const mockDocuments: Document[] = [
  {
    id: 'doc-1',
    name: 'Procuração Ad Judicia - Roberto',
    type: 'application/pdf',
    category: 'procuration',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    caseId: 'case-1',
    caseName: 'Despejo por Falta de Pagamento',
    version: 1,
    fileUrl: '/docs/proc-1.pdf',
    fileSize: 245760,
    uploadedById: 'user-2',
    uploadedByName: 'Dr. Carlos Eduardo Santos',
    createdAt: '2026-02-15T10:30:00Z',
    updatedAt: '2026-02-15T10:30:00Z',
  },
  {
    id: 'doc-2',
    name: 'Contrato de Honorários Advocatícios',
    type: 'application/pdf',
    category: 'contract',
    clientId: 'client-2',
    clientName: 'Juliana Mendes Ferreira',
    caseId: 'case-2',
    caseName: 'Divórcio Consensual',
    version: 2,
    fileUrl: '/docs/contrato-1.pdf',
    fileSize: 512000,
    uploadedById: 'user-2',
    uploadedByName: 'Dr. Carlos Eduardo Santos',
    createdAt: '2026-02-10T14:00:00Z',
    updatedAt: '2026-02-20T09:15:00Z',
  },
  {
    id: 'doc-3',
    name: 'Petição Inicial - Despejo',
    type: 'application/pdf',
    category: 'petition',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    caseId: 'case-1',
    caseName: 'Despejo por Falta de Pagamento',
    version: 3,
    fileUrl: '/docs/pet-1.pdf',
    fileSize: 1024000,
    uploadedById: 'user-2',
    uploadedByName: 'Dr. Carlos Eduardo Santos',
    createdAt: '2026-02-18T11:20:00Z',
    updatedAt: '2026-02-25T16:45:00Z',
  },
  {
    id: 'doc-4',
    name: 'Decisão - Antecipação de Tutela',
    type: 'application/pdf',
    category: 'decision',
    clientId: 'client-3',
    clientName: 'Pedro Henrique Lima',
    caseId: 'case-3',
    caseName: 'Reclamação - Horas Extras',
    version: 1,
    fileUrl: '/docs/dec-1.pdf',
    fileSize: 189440,
    uploadedById: 'user-3',
    uploadedByName: 'Ana Paula Rodrigues',
    createdAt: '2026-02-22T08:00:00Z',
    updatedAt: '2026-02-22T08:00:00Z',
  },
  {
    id: 'doc-5',
    name: 'Comprovante de Pagamento - Aluguel',
    type: 'application/pdf',
    category: 'receipt',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    caseId: 'case-1',
    caseName: 'Despejo por Falta de Pagamento',
    version: 1,
    fileUrl: '/docs/comp-1.pdf',
    fileSize: 98304,
    uploadedById: 'user-1',
    uploadedByName: 'Maria Fernanda Oliveira',
    createdAt: '2026-02-12T15:30:00Z',
    updatedAt: '2026-02-12T15:30:00Z',
  },
  {
    id: 'doc-6',
    name: 'Prova - Contrato de Locação',
    type: 'application/pdf',
    category: 'proof',
    clientId: 'client-1',
    clientName: 'Roberto Almeida Costa',
    caseId: 'case-1',
    caseName: 'Despejo por Falta de Pagamento',
    version: 1,
    fileUrl: '/docs/prova-1.pdf',
    fileSize: 358400,
    uploadedById: 'user-2',
    uploadedByName: 'Dr. Carlos Eduardo Santos',
    createdAt: '2026-02-14T09:00:00Z',
    updatedAt: '2026-02-14T09:00:00Z',
  },
  {
    id: 'doc-7',
    name: 'Procuração - Juliana Mendes',
    type: 'application/pdf',
    category: 'procuration',
    clientId: 'client-2',
    clientName: 'Juliana Mendes Ferreira',
    caseId: 'case-2',
    caseName: 'Divórcio Consensual',
    version: 1,
    fileUrl: '/docs/proc-2.pdf',
    fileSize: 204800,
    uploadedById: 'user-2',
    uploadedByName: 'Dr. Carlos Eduardo Santos',
    createdAt: '2026-02-08T13:45:00Z',
    updatedAt: '2026-02-08T13:45:00Z',
  },
  {
    id: 'doc-8',
    name: 'Contrato de Prestação de Serviços',
    type: 'application/pdf',
    category: 'contract',
    clientId: 'client-4',
    clientName: 'Fernanda Souza Silva',
    caseId: 'case-4',
    caseName: 'Indenização por Produto Defeituoso',
    version: 1,
    fileUrl: '/docs/contrato-2.pdf',
    fileSize: 425984,
    uploadedById: 'user-2',
    uploadedByName: 'Dr. Carlos Eduardo Santos',
    createdAt: '2026-02-20T10:00:00Z',
    updatedAt: '2026-02-20T10:00:00Z',
  },
  {
    id: 'doc-9',
    name: 'Petição Inicial - Reclamação Trabalhista',
    type: 'application/pdf',
    category: 'petition',
    clientId: 'client-3',
    clientName: 'Pedro Henrique Lima',
    caseId: 'case-3',
    caseName: 'Reclamação - Horas Extras',
    version: 2,
    fileUrl: '/docs/pet-2.pdf',
    fileSize: 768000,
    uploadedById: 'user-2',
    uploadedByName: 'Dr. Carlos Eduardo Santos',
    createdAt: '2026-02-16T14:30:00Z',
    updatedAt: '2026-02-24T11:00:00Z',
  },
  {
    id: 'doc-10',
    name: 'Decisão - Pensão Alimentícia',
    type: 'application/pdf',
    category: 'decision',
    clientId: 'client-6',
    clientName: 'Camila Ribeiro Oliveira',
    caseId: 'case-6',
    caseName: 'Revisão de Pensão Alimentícia',
    version: 1,
    fileUrl: '/docs/dec-2.pdf',
    fileSize: 156672,
    uploadedById: 'user-3',
    uploadedByName: 'Ana Paula Rodrigues',
    createdAt: '2026-02-26T09:30:00Z',
    updatedAt: '2026-02-26T09:30:00Z',
  },
  {
    id: 'doc-11',
    name: 'Comprovante de Residência',
    type: 'application/pdf',
    category: 'receipt',
    clientId: 'client-5',
    clientName: 'Marcos Vinícius Pereira',
    version: 1,
    fileUrl: '/docs/comp-2.pdf',
    fileSize: 112640,
    uploadedById: 'user-1',
    uploadedByName: 'Maria Fernanda Oliveira',
    createdAt: '2026-02-05T16:20:00Z',
    updatedAt: '2026-02-05T16:20:00Z',
  },
  {
    id: 'doc-12',
    name: 'Nota Técnica - Parecer Jurídico',
    type: 'application/pdf',
    category: 'other',
    clientId: 'client-7',
    clientName: 'Ricardo Gomes Martins',
    caseId: 'case-7',
    caseName: 'Contrato de Compra e Venda',
    version: 1,
    fileUrl: '/docs/outro-1.pdf',
    fileSize: 294912,
    uploadedById: 'user-2',
    uploadedByName: 'Dr. Carlos Eduardo Santos',
    createdAt: '2026-02-19T11:00:00Z',
    updatedAt: '2026-02-19T11:00:00Z',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

export function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [clientFilter, setClientFilter] = useState('');
  const [caseFilter, setCaseFilter] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const filteredDocuments = useMemo(() => {
    return mockDocuments.filter((doc) => {
      const matchesSearch =
        !searchQuery.trim() ||
        doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (doc.clientName ?? '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (doc.caseName ?? '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        !categoryFilter || doc.category === categoryFilter;
      const matchesClient = !clientFilter || doc.clientId === clientFilter;
      const matchesCase = !caseFilter || doc.caseId === caseFilter;
      return matchesSearch && matchesCategory && matchesClient && matchesCase;
    });
  }, [searchQuery, categoryFilter, clientFilter, caseFilter]);

  const stats = useMemo(() => {
    const total = mockDocuments.length;
    const petitions = mockDocuments.filter((d) => d.category === 'petition').length;
    const contracts = mockDocuments.filter((d) => d.category === 'contract').length;
    const procurations = mockDocuments.filter(
      (d) => d.category === 'procuration'
    ).length;
    return { total, petitions, contracts, procurations };
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    // In real app: handle file upload
  }, []);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploadModalOpen(false);
  };

  const handleDocumentAction = (action: string, doc: Document) => {
    switch (action) {
      case 'view':
        window.open(doc.fileUrl, '_blank');
        break;
      case 'download':
        window.open(doc.fileUrl, '_blank', 'download');
        break;
      case 'new-version':
        setIsUploadModalOpen(true);
        break;
      case 'delete':
        // In real app: confirm and delete
        break;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-900">Documentos</h1>
          <Badge variant="info" size="md">
            {filteredDocuments.length}{' '}
            {filteredDocuments.length === 1 ? 'documento' : 'documentos'}
          </Badge>
        </div>
        <Button
          variant="primary"
          iconLeft={<Plus className="size-4" />}
          onClick={() => setIsUploadModalOpen(true)}
        >
          Upload Documento
        </Button>
      </div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Stat icon={File} label="Total Documentos" value={stats.total} />
        <Stat icon={FileText} label="Petições" value={stats.petitions} />
        <Stat icon={FileSignature} label="Contratos" value={stats.contracts} />
        <Stat icon={FileSignature} label="Procurações" value={stats.procurations} />
      </motion.div>

      {/* Filter bar */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col lg:flex-row gap-4">
          <SearchInput
            placeholder="Buscar por nome, cliente ou caso..."
            onChange={setSearchQuery}
            className="flex-1 max-w-md"
          />
          <div className="flex flex-wrap gap-3">
            <Select
              options={CATEGORY_OPTIONS}
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full sm:w-44"
              selectClassName="border-gray-200"
            />
            <Select
              options={CLIENT_OPTIONS}
              value={clientFilter}
              onChange={(e) => setClientFilter(e.target.value)}
              className="w-full sm:w-44"
              selectClassName="border-gray-200"
            />
            <Select
              options={CASE_OPTIONS}
              value={caseFilter}
              onChange={(e) => setCaseFilter(e.target.value)}
              className="w-full sm:w-44"
              selectClassName="border-gray-200"
            />
            <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#1E63D6] text-white'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
                aria-label="Visualização em grade"
              >
                <LayoutGrid className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[#1E63D6] text-white'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
                aria-label="Visualização em lista"
              >
                <List className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div
              key="grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {filteredDocuments.map((doc) => {
                const IconComponent = getDocumentIcon(
                  doc.category as DocumentCategory
                );
                const iconColorClass =
                  CATEGORY_ICON_COLORS[doc.category as DocumentCategory];
                const badgeVariant =
                  CATEGORY_BADGE_VARIANTS[doc.category as DocumentCategory];

                return (
                  <motion.div key={doc.id} variants={itemVariants}>
                    <Card
                      padding="none"
                      className="group overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 hover:border-blue-300/50 bg-white rounded-xl border border-gray-200/80 shadow-sm"
                    >
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div
                            className={`flex shrink-0 items-center justify-center size-14 rounded-xl ${iconColorClass}`}
                          >
                            <IconComponent className="size-7" />
                          </div>
                          <DropdownMenu
                            trigger={
                              <button
                                type="button"
                                className="p-2 -m-2 rounded-lg text-gray-500 opacity-0 group-hover:opacity-100 hover:text-gray-900 hover:bg-gray-50 transition-all"
                                aria-label="Ações"
                              >
                                <MoreVertical className="size-4" />
                              </button>
                            }
                            items={[
                              {
                                id: 'view',
                                label: 'Visualizar',
                                icon: <Eye className="size-4" />,
                                onClick: () =>
                                  handleDocumentAction('view', doc),
                              },
                              {
                                id: 'download',
                                label: 'Download',
                                icon: <Download className="size-4" />,
                                onClick: () =>
                                  handleDocumentAction('download', doc),
                              },
                              {
                                id: 'new-version',
                                label: 'Nova Versão',
                                icon: <FilePlus className="size-4" />,
                                onClick: () =>
                                  handleDocumentAction('new-version', doc),
                              },
                              {
                                id: 'delete',
                                label: 'Excluir',
                                icon: <Trash2 className="size-4" />,
                                onClick: () =>
                                  handleDocumentAction('delete', doc),
                                danger: true,
                              },
                            ]}
                            align="right"
                          />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                          {doc.name}
                        </h3>
                        <Badge
                          variant={badgeVariant}
                          size="sm"
                          className="mb-3"
                        >
                          {CATEGORY_LABELS[doc.category as DocumentCategory]}
                        </Badge>
                        <p className="text-xs text-gray-500 mb-1">
                          Versão v{doc.version}
                        </p>
                        <p className="text-sm text-gray-600 mb-1">
                          {doc.clientName ?? '—'}
                        </p>
                        {doc.caseName && (
                          <p className="text-sm text-gray-500 mb-2 line-clamp-1">
                            {doc.caseName}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
                          <span>{formatDate(doc.createdAt)}</span>
                          <span>{formatFileSize(doc.fileSize)}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          Enviado por {doc.uploadedByName}
                        </p>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-xl border border-gray-200/80 bg-white shadow-sm overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-900">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Nome</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Categoria</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Cliente</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Caso</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Versão</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tamanho</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Enviado por</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Data</th>
                      <th className="px-4 py-3 w-12" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredDocuments.map((doc) => {
                      const IconComponent = getDocumentIcon(
                        doc.category as DocumentCategory
                      );
                      const badgeVariant =
                        CATEGORY_BADGE_VARIANTS[doc.category as DocumentCategory];

                      return (
                        <tr
                          key={doc.id}
                          className="transition-colors hover:bg-gray-50/50 cursor-pointer group"
                          onClick={() => handleDocumentAction('view', doc)}
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="shrink-0 rounded-lg bg-gray-50 p-2">
                                <IconComponent className="size-4 text-gray-500" />
                              </div>
                              <span className="font-medium text-gray-900">
                                {doc.name}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant={badgeVariant} size="sm">
                              {CATEGORY_LABELS[doc.category as DocumentCategory]}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {doc.clientName ?? '—'}
                          </td>
                          <td className="px-4 py-3 text-gray-500 max-w-[180px] truncate">
                            {doc.caseName ?? '—'}
                          </td>
                          <td className="px-4 py-3 text-gray-500">
                            v{doc.version}
                          </td>
                          <td className="px-4 py-3 text-gray-500">
                            {formatFileSize(doc.fileSize)}
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {doc.uploadedByName}
                          </td>
                          <td className="px-4 py-3 text-gray-500">
                            {formatDate(doc.createdAt)}
                          </td>
                          <td className="px-4 py-3">
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="opacity-0 group-hover:opacity-100"
                            >
                              <DropdownMenu
                                trigger={
                                  <button
                                    type="button"
                                    className="p-2 -m-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                                    aria-label="Ações"
                                  >
                                    <MoreVertical className="size-4" />
                                  </button>
                                }
                                items={[
                                  {
                                    id: 'view',
                                    label: 'Visualizar',
                                    icon: <Eye className="size-4" />,
                                    onClick: () =>
                                      handleDocumentAction('view', doc),
                                  },
                                  {
                                    id: 'download',
                                    label: 'Download',
                                    icon: <Download className="size-4" />,
                                    onClick: () =>
                                      handleDocumentAction('download', doc),
                                  },
                                  {
                                    id: 'new-version',
                                    label: 'Nova Versão',
                                    icon: <FilePlus className="size-4" />,
                                    onClick: () =>
                                      handleDocumentAction('new-version', doc),
                                  },
                                  {
                                    id: 'delete',
                                    label: 'Excluir',
                                    icon: <Trash2 className="size-4" />,
                                    onClick: () =>
                                      handleDocumentAction('delete', doc),
                                    danger: true,
                                  },
                                ]}
                                align="right"
                              />
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {filteredDocuments.length === 0 && (
          <div className="rounded-xl border border-gray-200/80 bg-white shadow-sm p-12">
            <p className="text-center text-gray-500">
              Nenhum documento encontrado com os filtros aplicados.
            </p>
          </div>
        )}
      </motion.div>

      {/* Upload Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Documento"
        size="lg"
        footer={
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setIsUploadModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button variant="primary" type="submit" form="upload-document-form">
              Upload
            </Button>
          </div>
        }
      >
        <form
          id="upload-document-form"
          onSubmit={handleUploadSubmit}
          className="space-y-6"
        >
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed py-12 px-6 transition-colors ${
              isDragging
                ? 'border-[#1E63D6] bg-blue-50/50'
                : 'border-gray-200 hover:border-blue-300/50 hover:bg-gray-50/50'
            }`}
          >
            <Upload className="size-12 text-gray-500 mb-4" />
            <p className="text-sm font-medium text-gray-900 mb-1">
              Arraste ou clique para enviar
            </p>
            <p className="text-xs text-gray-500 mb-4">
              PDF, DOC, DOCX ou imagens (máx. 10MB)
            </p>
            <Button variant="secondary" size="sm" type="button">
              Selecionar arquivo
            </Button>
          </div>

          <Input label="Nome do documento" placeholder="Ex: Procuração Ad Judicia" required />

          <Select
            label="Categoria"
            options={Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
              value,
              label,
            }))}
            placeholder="Selecione a categoria"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Cliente"
              options={[
                { value: '', label: 'Selecione o cliente (opcional)' },
                ...CLIENT_OPTIONS.filter((o) => o.value),
              ]}
            />
            <Select
              label="Caso"
              options={[
                { value: '', label: 'Selecione o caso (opcional)' },
                ...CASE_OPTIONS.filter((o) => o.value),
              ]}
            />
          </div>

          <Textarea
            label="Observações"
            placeholder="Observações sobre o documento..."
            rows={3}
          />
        </form>
      </Modal>
    </motion.div>
  );
}
