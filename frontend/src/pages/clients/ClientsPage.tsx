import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus } from 'lucide-react';
import {
  Button,
  SearchInput,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  Avatar,
  Badge,
  Modal,
  Input,
  Select,
  Textarea,
  DatePicker,
} from '@/components/ui';
import { formatCPF, formatPhone, formatDate } from '@/utils/formatters';
import type { Client } from '@/types';

const ITEMS_PER_PAGE = 5;

const mockClients: Client[] = [
  {
    id: 'client-1',
    name: 'Roberto Almeida Costa',
    cpf: '12345678900',
    rg: '123456789',
    birthDate: '1985-03-15',
    maritalStatus: 'Casado',
    phone: '1134567890',
    whatsapp: '11991234567',
    email: 'roberto.costa@email.com',
    address: {
      street: 'Rua das Flores',
      number: '123',
      complement: 'Apto 45',
      neighborhood: 'Centro',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01310100',
    },
    profession: 'Engenheiro Civil',
    income: 8500,
    leadSource: 'Indicação',
    notes: 'Cliente preferencial.',
    createdAt: '2025-01-05T14:30:00Z',
    updatedAt: '2026-02-15T09:20:00Z',
  },
  {
    id: 'client-2',
    name: 'Juliana Mendes Ferreira',
    cpf: '23456789011',
    birthDate: '1992-07-22',
    maritalStatus: 'Divorciada',
    phone: '21987654321',
    whatsapp: '21987654321',
    email: 'juliana.ferreira@gmail.com',
    address: {
      street: 'Avenida Atlântica',
      number: '500',
      neighborhood: 'Copacabana',
      city: 'Rio de Janeiro',
      state: 'RJ',
      zipCode: '22041080',
    },
    profession: 'Designer Gráfica',
    income: 4200,
    leadSource: 'Google',
    createdAt: '2025-03-12T10:15:00Z',
    updatedAt: '2026-02-20T11:00:00Z',
  },
  {
    id: 'client-3',
    name: 'Pedro Henrique Lima',
    cpf: '34567890122',
    birthDate: '1978-11-08',
    maritalStatus: 'Casado',
    phone: '3133445566',
    whatsapp: '31992345678',
    email: 'pedro.lima@empresa.com.br',
    address: {
      street: 'Rua da Bahia',
      number: '1200',
      complement: 'Sala 301',
      neighborhood: 'Centro',
      city: 'Belo Horizonte',
      state: 'MG',
      zipCode: '30160011',
    },
    profession: 'Empresário',
    income: 15000,
    leadSource: 'Indicação',
    createdAt: '2025-05-20T08:45:00Z',
    updatedAt: '2026-02-25T14:30:00Z',
  },
  {
    id: 'client-4',
    name: 'Fernanda Souza Silva',
    cpf: '45678901233',
    birthDate: '1990-04-30',
    maritalStatus: 'Solteira',
    phone: '4132345678',
    whatsapp: '41993456789',
    email: 'fernanda.silva@outlook.com',
    address: {
      street: 'Rua XV de Novembro',
      number: '789',
      neighborhood: 'Centro',
      city: 'Curitiba',
      state: 'PR',
      zipCode: '80020310',
    },
    profession: 'Professora',
    income: 5200,
    leadSource: 'Facebook',
    createdAt: '2025-08-03T16:20:00Z',
    updatedAt: '2026-02-10T09:15:00Z',
  },
  {
    id: 'client-5',
    name: 'Marcos Vinícius Pereira',
    cpf: '56789012344',
    birthDate: '1965-09-12',
    maritalStatus: 'Viúvo',
    phone: '5134567890',
    whatsapp: '51994567890',
    email: 'marcos.pereira@yahoo.com.br',
    address: {
      street: 'Avenida Borges de Medeiros',
      number: '1500',
      neighborhood: 'Praia de Belas',
      city: 'Porto Alegre',
      state: 'RS',
      zipCode: '90110150',
    },
    profession: 'Aposentado',
    income: 3800,
    leadSource: 'Indicação',
    createdAt: '2025-09-15T11:00:00Z',
    updatedAt: '2026-02-22T10:45:00Z',
  },
  {
    id: 'client-6',
    name: 'Camila Ribeiro Oliveira',
    cpf: '67890123455',
    birthDate: '1988-12-25',
    maritalStatus: 'Casada',
    phone: '6133456789',
    whatsapp: '61995678901',
    email: 'camila.oliveira@hotmail.com',
    address: {
      street: 'SQN 312 Bloco A',
      number: '15',
      neighborhood: 'Asa Norte',
      city: 'Brasília',
      state: 'DF',
      zipCode: '70734100',
    },
    profession: 'Funcionária Pública',
    income: 7800,
    leadSource: 'Site',
    createdAt: '2025-10-01T09:30:00Z',
    updatedAt: '2026-02-18T16:00:00Z',
  },
  {
    id: 'client-7',
    name: 'Ricardo Gomes Martins',
    cpf: '78901234566',
    birthDate: '1975-06-18',
    maritalStatus: 'Casado',
    phone: '1145678901',
    whatsapp: '11996789012',
    email: 'ricardo.martins@empresa.com',
    address: {
      street: 'Rua Augusta',
      number: '2500',
      complement: 'Conjunto 1201',
      neighborhood: 'Consolação',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01412100',
    },
    profession: 'Advogado',
    income: 12000,
    leadSource: 'Indicação',
    createdAt: '2025-11-20T14:00:00Z',
    updatedAt: '2026-02-26T08:30:00Z',
  },
  {
    id: 'client-8',
    name: 'Patrícia Santos Nascimento',
    cpf: '89012345677',
    birthDate: '1995-02-14',
    maritalStatus: 'Solteira',
    phone: '7132345678',
    whatsapp: '71997890123',
    email: 'patricia.nascimento@gmail.com',
    address: {
      street: 'Avenida Sete de Setembro',
      number: '890',
      neighborhood: 'Barra',
      city: 'Salvador',
      state: 'BA',
      zipCode: '40060001',
    },
    profession: 'Nutricionista',
    income: 4500,
    leadSource: 'Instagram',
    createdAt: '2025-12-10T10:45:00Z',
    updatedAt: '2026-02-24T12:20:00Z',
  },
];

const caseCountByClient: Record<string, number> = {
  'client-1': 2,
  'client-2': 2,
  'client-3': 2,
  'client-4': 1,
  'client-5': 1,
  'client-6': 2,
  'client-7': 1,
  'client-8': 1,
};

const maritalStatusOptions = [
  { value: '', label: 'Selecione' },
  { value: 'solteiro', label: 'Solteiro(a)' },
  { value: 'casado', label: 'Casado(a)' },
  { value: 'divorciado', label: 'Divorciado(a)' },
  { value: 'viuvo', label: 'Viúvo(a)' },
  { value: 'uniao_estavel', label: 'União Estável' },
];

const leadSourceOptions = [
  { value: '', label: 'Selecione' },
  { value: 'google', label: 'Google' },
  { value: 'indicacao', label: 'Indicação' },
  { value: 'site', label: 'Site' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'outro', label: 'Outro' },
];

const brazilianStates = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS',
  'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC',
  'SP', 'SE', 'TO',
];

export function ClientsPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isNewClientModalOpen, setIsNewClientModalOpen] = useState(false);

  const filteredClients = useMemo(() => {
    if (!searchQuery.trim()) return mockClients;
    const q = searchQuery.toLowerCase();
    return mockClients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.cpf.replace(/\D/g, '').includes(q.replace(/\D/g, '')) ||
        c.email.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredClients.length / ITEMS_PER_PAGE));
  const paginatedClients = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredClients.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredClients, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const handleNewClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsNewClientModalOpen(false);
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
          <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
          <Badge variant="info" size="md">
            {filteredClients.length} {filteredClients.length === 1 ? 'cliente' : 'clientes'}
          </Badge>
        </div>
        <Button
          variant="primary"
          iconLeft={<UserPlus className="size-4" />}
          onClick={() => setIsNewClientModalOpen(true)}
        >
          Novo Cliente
        </Button>
      </div>

      <div className="grid gap-4">
        <SearchInput
          placeholder="Buscar por nome, CPF ou e-mail..."
          onChange={setSearchQuery}
          className="max-w-md"
        />

        <div className="rounded-xl border border-gray-200/80 bg-white shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableCell header>Nome</TableCell>
                <TableCell header>CPF</TableCell>
                <TableCell header>Telefone</TableCell>
                <TableCell header>E-mail</TableCell>
                <TableCell header>Casos</TableCell>
                <TableCell header>Cadastro</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedClients.map((client) => (
                <TableRow
                  key={client.id}
                  onClick={() => navigate(`/clients/${client.id}`)}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar name={client.name} size="sm" />
                      <span className="font-medium text-gray-900">
                        {client.name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {formatCPF(client.cpf)}
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {formatPhone(client.phone)}
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {client.email}
                  </TableCell>
                  <TableCell>
                    <Badge variant="default" size="sm">
                      {caseCountByClient[client.id] ?? 0}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {formatDate(client.createdAt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <TablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>

      <Modal
        isOpen={isNewClientModalOpen}
        onClose={() => setIsNewClientModalOpen(false)}
        title="Novo Cliente"
        size="xl"
        footer={
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setIsNewClientModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button variant="primary" type="submit" form="new-client-form">
              Cadastrar
            </Button>
          </div>
        }
      >
        <form
          id="new-client-form"
          onSubmit={handleNewClientSubmit}
          className="space-y-8"
        >
          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
              Dados Pessoais
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Input label="Nome completo" required placeholder="Nome do cliente" />
              <Input label="CPF" required placeholder="000.000.000-00" />
              <Input label="RG" placeholder="RG do cliente" />
              <DatePicker label="Data de nascimento" />
              <Select
                label="Estado civil"
                options={maritalStatusOptions}
                placeholder="Selecione"
              />
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
              Contato
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Input label="Telefone" required placeholder="(00) 0000-0000" />
              <Input label="WhatsApp" placeholder="(00) 00000-0000" />
              <Input label="E-mail" type="email" required placeholder="email@exemplo.com" />
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
              Endereço
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Input label="CEP" placeholder="00000-000" />
              <Input label="Rua" placeholder="Nome da rua" className="sm:col-span-2" />
              <Input label="Número" placeholder="Nº" />
              <Input label="Complemento" placeholder="Apto, sala..." />
              <Input label="Bairro" placeholder="Bairro" />
              <Input label="Cidade" placeholder="Cidade" />
              <Select
                label="Estado"
                options={[
                  { value: '', label: 'UF' },
                  ...brazilianStates.map((uf) => ({ value: uf, label: uf })),
                ]}
                placeholder="UF"
              />
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
              Outras Informações
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Input label="Profissão" placeholder="Profissão" />
              <Input label="Renda (R$)" type="number" placeholder="0,00" />
              <Select
                label="Origem do lead"
                options={leadSourceOptions}
                placeholder="Selecione"
              />
              <div className="sm:col-span-2 lg:col-span-3">
                <Textarea
                  label="Observações"
                  placeholder="Anotações sobre o cliente..."
                  rows={3}
                />
              </div>
            </div>
          </section>
        </form>
      </Modal>
    </motion.div>
  );
}
