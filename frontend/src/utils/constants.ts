export const CASE_STATUS_LABELS: Record<string, string> = {
  triage: 'Triagem',
  documentation: 'Documentação',
  elaboration: 'Elaboração',
  review: 'Revisão',
  filed: 'Protocolado',
  in_progress: 'Em Andamento',
  awaiting_client: 'Aguardando Cliente',
  awaiting_court: 'Aguardando Tribunal',
  closed: 'Encerrado',
  archived: 'Arquivado',
};

export const CASE_STATUS_COLORS: Record<string, string> = {
  triage: 'bg-yellow-100 text-yellow-800',
  documentation: 'bg-orange-100 text-orange-800',
  elaboration: 'bg-blue-100 text-blue-800',
  review: 'bg-purple-100 text-purple-800',
  filed: 'bg-indigo-100 text-indigo-800',
  in_progress: 'bg-accent/10 text-accent',
  awaiting_client: 'bg-gold/10 text-gold-dark',
  awaiting_court: 'bg-gray-100 text-gray-800',
  closed: 'bg-green-100 text-green-800',
  archived: 'bg-gray-200 text-gray-600',
};

export const CASE_AREA_LABELS: Record<string, string> = {
  family: 'Família',
  labor: 'Trabalhista',
  social_security: 'Previdenciário',
  civil: 'Cível',
  criminal: 'Penal',
  tax: 'Tributário',
  consumer: 'Consumidor',
  real_estate: 'Imobiliário',
  corporate: 'Empresarial',
  other: 'Outro',
};

export const LEAD_STATUS_LABELS: Record<string, string> = {
  new: 'Novo Lead',
  contacted: 'Contato Feito',
  scheduled: 'Agendado',
  attended: 'Compareceu',
  proposal_sent: 'Proposta Enviada',
  closed: 'Fechado',
  lost: 'Perdido',
};

export const LEAD_STATUS_COLORS: Record<string, string> = {
  new: 'bg-blue-100 text-blue-800',
  contacted: 'bg-indigo-100 text-indigo-800',
  scheduled: 'bg-purple-100 text-purple-800',
  attended: 'bg-yellow-100 text-yellow-800',
  proposal_sent: 'bg-gold/10 text-gold-dark',
  closed: 'bg-green-100 text-green-800',
  lost: 'bg-red-100 text-red-800',
};

export const TASK_PRIORITY_LABELS: Record<string, string> = {
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta',
  urgent: 'Urgente',
};

export const TASK_PRIORITY_COLORS: Record<string, string> = {
  low: 'bg-gray-100 text-gray-700',
  medium: 'bg-blue-100 text-blue-700',
  high: 'bg-orange-100 text-orange-700',
  urgent: 'bg-red-100 text-red-700',
};

export const TASK_STATUS_LABELS: Record<string, string> = {
  pending: 'Pendente',
  in_progress: 'Em Andamento',
  completed: 'Concluída',
  cancelled: 'Cancelada',
};

export const INVOICE_STATUS_LABELS: Record<string, string> = {
  pending: 'Pendente',
  paid: 'Pago',
  overdue: 'Vencido',
  renegotiated: 'Renegociado',
};

export const INVOICE_STATUS_COLORS: Record<string, string> = {
  pending: 'bg-gold/10 text-gold-dark',
  paid: 'bg-green-100 text-green-800',
  overdue: 'bg-red-100 text-red-800',
  renegotiated: 'bg-purple-100 text-purple-800',
};

export const CONTRACT_TYPE_LABELS: Record<string, string> = {
  fixed: 'Honorários Fixos',
  success: 'Êxito',
  package: 'Pacote',
  hourly: 'Por Hora',
};

export const DOCUMENT_CATEGORY_LABELS: Record<string, string> = {
  procuration: 'Procuração',
  contract: 'Contrato',
  petition: 'Petição',
  decision: 'Decisão',
  receipt: 'Comprovante',
  proof: 'Prova',
  other: 'Outro',
};

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  pix: 'PIX',
  card: 'Cartão',
  boleto: 'Boleto',
  transfer: 'Transferência',
};
