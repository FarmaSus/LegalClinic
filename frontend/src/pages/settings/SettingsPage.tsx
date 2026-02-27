import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Shield,
  Scale,
  FileText,
  Settings,
  UserPlus,
  MoreVertical,
  Pencil,
  UserX,
  KeyRound,
  Check,
  X,
  Plus,
  Trash2,
  FileCode,
  FileSignature,
  Upload,
} from 'lucide-react';
import {
  Button,
  Input,
  Select,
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
  Avatar,
  Tabs,
  DropdownMenu,
} from '@/components/ui';
import type { TabItem } from '@/components/ui';
import type { SelectOption } from '@/components/ui';

const TAB_ITEMS: TabItem[] = [
  { id: 'usuarios', label: 'Usuários', icon: Users },
  { id: 'permissoes', label: 'Permissões', icon: Shield },
  { id: 'taxonomias', label: 'Taxonomias', icon: Scale },
  { id: 'templates', label: 'Templates', icon: FileText },
  { id: 'sistema', label: 'Sistema', icon: Settings },
];

type UserProfile =
  | 'Admin'
  | 'Gestor'
  | 'Advogado'
  | 'Estagiário'
  | 'Financeiro'
  | 'Recepção';

const mockUsers = [
  {
    id: '1',
    name: 'Dr. Carlos Mendes',
    email: 'carlos.mendes@legalclinic.com.br',
    profile: 'Admin' as UserProfile,
    oab: 'SP 123.456',
    status: 'ativo',
  },
  {
    id: '2',
    name: 'Dra. Ana Lima',
    email: 'ana.lima@legalclinic.com.br',
    profile: 'Advogado' as UserProfile,
    oab: 'SP 234.567',
    status: 'ativo',
  },
  {
    id: '3',
    name: 'João Silva',
    email: 'joao.silva@legalclinic.com.br',
    profile: 'Estagiário' as UserProfile,
    oab: '',
    status: 'ativo',
  },
  {
    id: '4',
    name: 'Maria Santos',
    email: 'maria.santos@legalclinic.com.br',
    profile: 'Recepção' as UserProfile,
    oab: '',
    status: 'ativo',
  },
  {
    id: '5',
    name: 'Roberto Costa',
    email: 'roberto.costa@legalclinic.com.br',
    profile: 'Financeiro' as UserProfile,
    oab: '',
    status: 'ativo',
  },
  {
    id: '6',
    name: 'Fernanda Oliveira',
    email: 'fernanda.oliveira@legalclinic.com.br',
    profile: 'Gestor' as UserProfile,
    oab: 'RJ 345.678',
    status: 'inativo',
  },
];

const MODULES = [
  'Dashboard',
  'Leads',
  'Clientes',
  'Casos',
  'Prazos',
  'Tarefas',
  'Documentos',
  'Contratos',
  'Financeiro',
  'Relatórios',
  'Configurações',
  'Auditoria',
];

const PROFILES: UserProfile[] = [
  'Admin',
  'Gestor',
  'Advogado',
  'Estagiário',
  'Financeiro',
  'Recepção',
];

const profileOptions: SelectOption[] = [
  { value: 'Admin', label: 'Admin' },
  { value: 'Gestor', label: 'Gestor' },
  { value: 'Advogado', label: 'Advogado' },
  { value: 'Estagiário', label: 'Estagiário' },
  { value: 'Financeiro', label: 'Financeiro' },
  { value: 'Recepção', label: 'Recepção' },
];

const mockAreas = [
  { id: '1', name: 'Direito Civil' },
  { id: '2', name: 'Direito Trabalhista' },
  { id: '3', name: 'Direito Previdenciário' },
  { id: '4', name: 'Direito de Família' },
  { id: '5', name: 'Direito Empresarial' },
  { id: '6', name: 'Direito Tributário' },
  { id: '7', name: 'Direito Penal' },
  { id: '8', name: 'Direito Imobiliário' },
];

const mockServiceTypes: Record<string, { id: string; name: string }[]> = {
  '1': [
    { id: 's1', name: 'Indenizações' },
    { id: 's2', name: 'Responsabilidade Civil' },
    { id: 's3', name: 'Contratos' },
    { id: 's4', name: 'Usucapião' },
  ],
  '2': [
    { id: 's5', name: 'Rescisão Trabalhista' },
    { id: 's6', name: 'Horas Extras' },
    { id: 's7', name: 'FGTS' },
    { id: 's8', name: 'Acidente de Trabalho' },
  ],
  '3': [
    { id: 's9', name: 'Aposentadoria' },
    { id: 's10', name: 'Auxílio-doença' },
    { id: 's11', name: 'BPC/LOAS' },
    { id: 's12', name: 'Revisão de Benefício' },
  ],
  '4': [
    { id: 's13', name: 'Divórcio' },
    { id: 's14', name: 'Pensão Alimentícia' },
    { id: 's15', name: 'Guarda e Visitação' },
    { id: 's16', name: 'Inventário' },
  ],
  '5': [
    { id: 's17', name: 'Constituição de Empresa' },
    { id: 's18', name: 'Recuperação Judicial' },
    { id: 's19', name: 'Falência' },
  ],
  '6': [
    { id: 's20', name: 'Imposto de Renda' },
    { id: 's21', name: 'ICMS' },
    { id: 's22', name: 'Execução Fiscal' },
  ],
  '7': [
    { id: 's23', name: 'Defesa Criminal' },
    { id: 's24', name: 'Ação Penal' },
    { id: 's25', name: 'Habeas Corpus' },
  ],
  '8': [
    { id: 's26', name: 'Regularização de Imóvel' },
    { id: 's27', name: 'Compra e Venda' },
    { id: 's28', name: 'Locação' },
    { id: 's29', name: 'Despejo' },
  ],
};

const mockTemplates = [
  {
    id: '1',
    name: 'Procuração',
    type: 'document',
    lastUpdated: '2026-02-20',
  },
  {
    id: '2',
    name: 'Contrato de Honorários',
    type: 'document',
    lastUpdated: '2026-02-18',
  },
  {
    id: '3',
    name: 'Petição Inicial',
    type: 'document',
    lastUpdated: '2026-02-15',
  },
  {
    id: '4',
    name: 'Recurso',
    type: 'document',
    lastUpdated: '2026-02-10',
  },
  {
    id: '5',
    name: 'Proposta Padrão',
    type: 'proposal',
    lastUpdated: '2026-02-22',
  },
  {
    id: '6',
    name: 'Proposta Premium',
    type: 'proposal',
    lastUpdated: '2026-02-25',
  },
];

function getInitialPermissions(): Record<string, Record<string, boolean>> {
  const matrix: Record<string, Record<string, boolean>> = {};
  MODULES.forEach((mod) => {
    matrix[mod] = {};
    PROFILES.forEach((prof) => {
      if (prof === 'Admin') matrix[mod][prof] = true;
      else if (prof === 'Gestor')
        matrix[mod][prof] = !['Configurações', 'Auditoria'].includes(mod);
      else if (prof === 'Advogado')
        matrix[mod][prof] = ['Dashboard', 'Leads', 'Clientes', 'Casos', 'Prazos', 'Tarefas', 'Documentos', 'Contratos'].includes(mod);
      else if (prof === 'Estagiário')
        matrix[mod][prof] = ['Dashboard', 'Clientes', 'Casos', 'Prazos', 'Tarefas', 'Documentos'].includes(mod);
      else if (prof === 'Financeiro')
        matrix[mod][prof] = ['Dashboard', 'Clientes', 'Financeiro', 'Contratos'].includes(mod);
      else matrix[mod][prof] = ['Dashboard', 'Leads', 'Clientes'].includes(mod);
    });
  });
  return matrix;
}

const timezoneOptions: SelectOption[] = [
  { value: 'America/Sao_Paulo', label: 'Brasília (GMT-3)' },
  { value: 'America/Manaus', label: 'Manaus (GMT-4)' },
  { value: 'America/Rio_Branco', label: 'Rio Branco (GMT-5)' },
];

const currencyOptions: SelectOption[] = [{ value: 'BRL', label: 'Real (BRL)' }];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('usuarios');
  const [isNewUserModalOpen, setIsNewUserModalOpen] = useState(false);
  const [permissions, setPermissions] = useState(getInitialPermissions);
  const [systemSettings, setSystemSettings] = useState({
    companyName: 'LegalClinic Advocacia',
    cnpj: '12.345.678/0001-90',
    address: 'Av. Paulista, 1000 - Bela Vista, São Paulo - SP',
    phone: '(11) 3456-7890',
    email: 'contato@legalclinic.com.br',
    timezone: 'America/Sao_Paulo',
    currency: 'BRL',
    defaultPenalty: '2',
    defaultInterest: '1',
    toleranceDays: '5',
    autoBackup: true,
    logRetentionDays: '90',
  });

  const togglePermission = (module: string, profile: UserProfile) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: {
        ...prev[module],
        [profile]: !prev[module]?.[profile],
      },
    }));
  };

  const handleNewUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsNewUserModalOpen(false);
  };

  const handleSavePermissions = () => {
    // Mock save
  };

  const handleSaveSystemSettings = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock save
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <h1 className="text-2xl font-bold text-gray-900">Configurações</h1>

      <Tabs
        tabs={TAB_ITEMS}
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      >
        <AnimatePresence mode="wait">
          {activeTab === 'usuarios' && (
            <motion.div
              key="usuarios"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex justify-end">
                <Button
                  variant="primary"
                  iconLeft={<UserPlus className="size-4" />}
                  onClick={() => setIsNewUserModalOpen(true)}
                >
                  Novo Usuário
                </Button>
              </div>
              <Card padding="none">
                <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableCell header>Nome</TableCell>
                      <TableCell header>E-mail</TableCell>
                      <TableCell header>Perfil</TableCell>
                      <TableCell header>OAB</TableCell>
                      <TableCell header>Status</TableCell>
                      <TableCell header className="w-16"> </TableCell>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar name={user.name} size="sm" />
                            <span className="font-medium text-gray-900">
                              {user.name}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-600">
                          {user.email}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              user.profile === 'Admin'
                                ? 'gold'
                                : user.profile === 'Gestor'
                                  ? 'info'
                                  : 'default'
                            }
                            size="sm"
                          >
                            {user.profile}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-600">
                          {user.oab || '—'}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={user.status === 'ativo' ? 'success' : 'danger'}
                            size="sm"
                          >
                            {user.status === 'ativo' ? 'Ativo' : 'Inativo'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu
                            trigger={
                              <button
                                type="button"
                                className="p-2 rounded-lg hover:bg-gray-50 text-gray-500 hover:text-gray-900 transition-colors"
                                aria-label="Ações"
                              >
                                <MoreVertical className="size-4" />
                              </button>
                            }
                            items={[
                              {
                                id: 'edit',
                                label: 'Editar',
                                icon: <Pencil className="size-4" />,
                                onClick: () => {},
                              },
                              {
                                id: 'deactivate',
                                label: 'Desativar',
                                icon: <UserX className="size-4" />,
                                onClick: () => {},
                              },
                              {
                                id: 'reset',
                                label: 'Redefinir Senha',
                                icon: <KeyRound className="size-4" />,
                                onClick: () => {},
                              },
                            ]}
                            align="right"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'permissoes' && (
            <motion.div
              key="permissoes"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Módulo
                      </th>
                      {PROFILES.map((prof) => (
                        <th
                          key={prof}
                          className="px-3 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[90px]"
                        >
                          {prof}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {MODULES.map((mod) => (
                      <tr key={mod} className="hover:bg-gray-50/80">
                        <td className="px-4 py-2.5 font-medium text-gray-900">
                          {mod}
                        </td>
                        {PROFILES.map((prof) => {
                          const allowed = permissions[mod]?.[prof] ?? false;
                          return (
                            <td
                              key={prof}
                              className="px-2 py-2 text-center"
                            >
                              <button
                                type="button"
                                onClick={() => togglePermission(mod, prof)}
                                className={`
                                  w-8 h-8 rounded-lg flex items-center justify-center transition-colors
                                  ${allowed ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}
                                  hover:opacity-80
                                `}
                                title={allowed ? 'Permitido (clique para negar)' : 'Negado (clique para permitir)'}
                              >
                                {allowed ? (
                                  <Check className="size-4" />
                                ) : (
                                  <X className="size-4" />
                                )}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex justify-end">
                <Button
                  variant="primary"
                  onClick={handleSavePermissions}
                >
                  Salvar Permissões
                </Button>
              </div>
            </motion.div>
          )}

          {activeTab === 'taxonomias' && (
            <motion.div
              key="taxonomias"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader
                    title="Áreas do Direito"
                    action={
                      <Button variant="secondary" size="sm" iconLeft={<Plus className="size-4" />}>
                        Adicionar
                      </Button>
                    }
                  />
                  <CardBody>
                    <ul className="space-y-2">
                      {mockAreas.map((area) => (
                        <li
                          key={area.id}
                          className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50"
                        >
                          <span className="text-gray-900">{area.name}</span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              className="p-1.5 rounded text-gray-500 hover:text-[#1E63D6] hover:bg-blue-50"
                              aria-label="Editar"
                            >
                              <Pencil className="size-4" />
                            </button>
                            <button
                              type="button"
                              className="p-1.5 rounded text-gray-500 hover:text-red-600 hover:bg-red-50"
                              aria-label="Excluir"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardBody>
                </Card>
                <Card>
                  <CardHeader
                    title="Tipos de Serviço"
                    action={
                      <Button variant="secondary" size="sm" iconLeft={<Plus className="size-4" />}>
                        Adicionar
                      </Button>
                    }
                  />
                  <CardBody>
                    <div className="space-y-4">
                      {mockAreas.map((area) => {
                        const services = mockServiceTypes[area.id] ?? [];
                        if (services.length === 0) return null;
                        return (
                          <div key={area.id}>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                              {area.name}
                            </p>
                            <ul className="space-y-2">
                              {services.map((svc) => (
                                <li
                                  key={svc.id}
                                  className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50"
                                >
                                  <span className="text-gray-900">{svc.name}</span>
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      className="p-1.5 rounded text-gray-500 hover:text-[#1E63D6] hover:bg-blue-50"
                                      aria-label="Editar"
                                    >
                                      <Pencil className="size-4" />
                                    </button>
                                    <button
                                      type="button"
                                      className="p-1.5 rounded text-gray-500 hover:text-red-600 hover:bg-red-50"
                                      aria-label="Excluir"
                                    >
                                      <Trash2 className="size-4" />
                                    </button>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </CardBody>
                </Card>
              </div>
            </motion.div>
          )}

          {activeTab === 'templates' && (
            <motion.div
              key="templates"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex justify-end">
                <Button
                  variant="primary"
                  iconLeft={<Plus className="size-4" />}
                >
                  Novo Template
                </Button>
              </div>
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {mockTemplates.map((tpl) => (
                  <motion.div key={tpl.id} variants={itemVariants}>
                    <Card className="h-full bg-white rounded-xl border border-gray-200/80 shadow-sm">
                      <div className="flex items-start gap-4">
                        <div className="shrink-0 rounded-lg bg-blue-50 p-3">
                          {tpl.type === 'document' ? (
                            <FileCode className="size-6 text-[#1E63D6]" />
                          ) : (
                            <FileSignature className="size-6 text-[#1E63D6]" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-semibold text-gray-900">{tpl.name}</h4>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Atualizado em {new Date(tpl.lastUpdated).toLocaleDateString('pt-BR')}
                          </p>
                          <div className="flex gap-2 mt-3">
                            <Button variant="ghost" size="sm">
                              Editar
                            </Button>
                            <Button variant="ghost" size="sm">
                              Duplicar
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'sistema' && (
            <motion.div
              key="sistema"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <form onSubmit={handleSaveSystemSettings} className="space-y-6">
                <Card>
                  <CardHeader title="Dados da Empresa" />
                  <CardBody>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Nome da empresa"
                        value={systemSettings.companyName}
                        onChange={(e) =>
                          setSystemSettings((s) => ({
                            ...s,
                            companyName: e.target.value,
                          }))
                        }
                      />
                      <Input
                        label="CNPJ"
                        value={systemSettings.cnpj}
                        onChange={(e) =>
                          setSystemSettings((s) => ({ ...s, cnpj: e.target.value }))
                        }
                      />
                      <Input
                        label="Endereço"
                        value={systemSettings.address}
                        onChange={(e) =>
                          setSystemSettings((s) => ({
                            ...s,
                            address: e.target.value,
                          }))
                        }
                        className="sm:col-span-2"
                      />
                      <Input
                        label="Telefone"
                        value={systemSettings.phone}
                        onChange={(e) =>
                          setSystemSettings((s) => ({ ...s, phone: e.target.value }))
                        }
                      />
                      <Input
                        label="E-mail"
                        type="email"
                        value={systemSettings.email}
                        onChange={(e) =>
                          setSystemSettings((s) => ({ ...s, email: e.target.value }))
                        }
                      />
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-gray-900 mb-1.5">
                          Logo
                        </label>
                        <div
                          className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-[#1E63D6]/50 transition-colors cursor-pointer"
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => e.key === 'Enter' && {}}
                        >
                          <Upload className="size-10 mx-auto text-gray-500 mb-2" />
                          <p className="text-sm text-gray-500">
                            Arraste uma imagem ou clique para selecionar
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardBody>
                </Card>

                <Card>
                  <CardHeader title="Preferências" />
                  <CardBody>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <Select
                        label="Fuso horário"
                        options={timezoneOptions}
                        value={systemSettings.timezone}
                        onChange={(e) =>
                          setSystemSettings((s) => ({
                            ...s,
                            timezone: e.target.value,
                          }))
                        }
                      />
                      <Select
                        label="Moeda"
                        options={currencyOptions}
                        value={systemSettings.currency}
                        onChange={(e) =>
                          setSystemSettings((s) => ({
                            ...s,
                            currency: e.target.value,
                          }))
                        }
                      />
                      <Input
                        label="Multa padrão (%)"
                        type="number"
                        value={systemSettings.defaultPenalty}
                        onChange={(e) =>
                          setSystemSettings((s) => ({
                            ...s,
                            defaultPenalty: e.target.value,
                          }))
                        }
                      />
                      <Input
                        label="Juros padrão (%)"
                        type="number"
                        value={systemSettings.defaultInterest}
                        onChange={(e) =>
                          setSystemSettings((s) => ({
                            ...s,
                            defaultInterest: e.target.value,
                          }))
                        }
                      />
                      <Input
                        label="Dias de tolerância"
                        type="number"
                        value={systemSettings.toleranceDays}
                        onChange={(e) =>
                          setSystemSettings((s) => ({
                            ...s,
                            toleranceDays: e.target.value,
                          }))
                        }
                      />
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-900">
                          Backup automático
                        </label>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={systemSettings.autoBackup}
                          onClick={() =>
                            setSystemSettings((s) => ({
                              ...s,
                              autoBackup: !s.autoBackup,
                            }))
                          }
                          className={`
                            relative w-12 h-6 rounded-full transition-colors
                            ${systemSettings.autoBackup ? 'bg-emerald-500' : 'bg-gray-100'}
                          `}
                        >
                          <span
                            className={`
                              absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform
                              ${systemSettings.autoBackup ? 'left-7' : 'left-1'}
                            `}
                          />
                        </button>
                      </div>
                      <Input
                        label="Retenção de logs (dias)"
                        type="number"
                        value={systemSettings.logRetentionDays}
                        onChange={(e) =>
                          setSystemSettings((s) => ({
                            ...s,
                            logRetentionDays: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </CardBody>
                </Card>

                <div className="flex justify-end">
                  <Button type="submit" variant="primary">
                    Salvar Configurações
                  </Button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </Tabs>

      <Modal
        isOpen={isNewUserModalOpen}
        onClose={() => setIsNewUserModalOpen(false)}
        title="Novo Usuário"
        size="lg"
        footer={
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setIsNewUserModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button variant="primary" type="submit" form="new-user-form">
              Cadastrar
            </Button>
          </div>
        }
      >
        <form
          id="new-user-form"
          onSubmit={handleNewUserSubmit}
          className="space-y-4"
        >
          <Input label="Nome" required placeholder="Nome completo" />
          <Input label="E-mail" type="email" required placeholder="email@exemplo.com" />
          <Select
            label="Perfil"
            options={profileOptions}
            placeholder="Selecione o perfil"
          />
          <Input label="OAB (se advogado)" placeholder="SP 123.456" />
          <Input label="Telefone" placeholder="(00) 00000-0000" />
          <Input
            label="Senha temporária"
            type="password"
            required
            placeholder="Senha inicial"
          />
        </form>
      </Modal>
    </motion.div>
  );
}
