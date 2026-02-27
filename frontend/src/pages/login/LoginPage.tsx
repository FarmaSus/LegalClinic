import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Button, Input } from '@/components/ui';
import { clsx } from 'clsx';

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      id: 'user-1',
      name: 'Dr. Carlos Mendes',
      email: 'carlos@legalclinic.com.br',
      role: 'admin' as const,
      active: true,
      createdAt: '2025-01-15',
    });
    navigate('/');
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const floatingVariants: Variants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const rotateVariants: Variants = {
    animate: {
      rotate: [0, 360],
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: 'linear',
      },
    },
  };

  const ScaleIcon = () => (
    <svg
      className="w-8 h-8"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Scale base */}
      <line
        x1="50"
        y1="10"
        x2="50"
        y2="90"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Top beam */}
      <line
        x1="25"
        y1="35"
        x2="75"
        y2="35"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Left pan */}
      <path
        d="M25 35 L15 35 L15 60 L25 60 Z"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right pan */}
      <path
        d="M75 35 L85 35 L85 60 L75 60 Z"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left pan chains */}
      <line
        x1="20"
        y1="35"
        x2="20"
        y2="50"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="30"
        y1="35"
        x2="30"
        y2="50"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Right pan chains */}
      <line
        x1="70"
        y1="35"
        x2="70"
        y2="50"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="80"
        y1="35"
        x2="80"
        y2="50"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Center circle */}
      <circle cx="50" cy="35" r="4" fill="currentColor" />
    </svg>
  );

  const features = [
    'Gestão de Casos',
    'Controle Financeiro',
    'Prazos Automatizados',
  ];

  return (
    <div className="min-h-screen flex">
      {/* LEFT SIDE - Brand */}
      <motion.div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0B2A5B 0%, #0F3A7D 50%, #071D3F 100%)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Animated decorative circles */}
        <motion.div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full"
          style={{ background: 'rgba(255, 255, 255, 0.05)' }}
          variants={rotateVariants}
          animate="animate"
        />
        <motion.div
          className="absolute top-1/3 -left-24 w-72 h-72 rounded-full"
          style={{ background: 'rgba(212, 175, 55, 0.1)' }}
          variants={floatingVariants}
          animate="animate"
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full"
          style={{ background: 'rgba(30, 99, 214, 0.15)' }}
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 1 }}
        />

        {/* Large scale of justice SVG background */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center opacity-[0.08]"
          variants={floatingVariants}
          animate="animate"
        >
          <svg
            className="w-[600px] h-[600px]"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line
              x1="50"
              y1="10"
              x2="50"
              y2="90"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="25"
              y1="35"
              x2="75"
              y2="35"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M25 35 L15 35 L15 60 L25 60 Z"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M75 35 L85 35 L85 60 L75 60 Z"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="20"
              y1="35"
              x2="20"
              y2="50"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="30"
              y1="35"
              x2="30"
              y2="50"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="70"
              y1="35"
              x2="70"
              y2="50"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="80"
              y1="35"
              x2="80"
              y2="50"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="50" cy="35" r="3" fill="white" />
          </svg>
        </motion.div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between px-12 xl:px-20 py-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex-1 flex flex-col justify-center"
          >
            {/* Logo */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 mb-12"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg"
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div className="text-[#D4AF37]">
                  <ScaleIcon />
                </div>
              </div>
              <span className="text-3xl font-bold text-white tracking-tight">
                LegalClinic
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6"
              style={{ letterSpacing: '-0.02em' }}
            >
              Sistema de Gestão Jurídica
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-xl text-white/90 max-w-lg leading-relaxed mb-8"
            >
              Gerencie clientes, casos e processos com eficiência e segurança.
            </motion.p>

            {/* Gold accent line */}
            <motion.div
              variants={itemVariants}
              className="h-1 w-24 mb-12"
              style={{ background: '#D4AF37' }}
            />

            {/* Feature bullets */}
            <motion.div
              variants={containerVariants}
              className="space-y-4"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  variants={itemVariants}
                  custom={index}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                  <span className="text-lg text-white/90">{feature}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* RIGHT SIDE - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white p-6 sm:p-8 lg:p-12 xl:p-16">
        <motion.div
          className="w-full max-w-md"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-3 tracking-tight">
              Bem-vindo de volta
            </h2>
            <p className="text-[#94A3B8] text-base">
              Acesse sua conta para continuar
            </p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <motion.div variants={itemVariants}>
              <Input
                label="E-mail"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                iconLeft={<Mail className="size-4" />}
                autoComplete="email"
                className="group"
              />
            </motion.div>

            {/* Password Input */}
            <motion.div variants={itemVariants} className="relative">
              <Input
                label="Senha"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                iconLeft={<Lock className="size-4" />}
                autoComplete="current-password"
                inputClassName="pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-[#94A3B8] hover:text-[#0F172A] transition-colors p-1.5 rounded-md hover:bg-[#F1F5F9]"
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </motion.div>

            {/* Remember me & Forgot password */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-between gap-2 pt-1"
            >
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className={clsx(
                    'size-4 rounded border-2 transition-all cursor-pointer',
                    'border-[#CBD5E1] text-[#1E63D6]',
                    'focus:ring-2 focus:ring-[#1E63D6]/30 focus:ring-offset-0',
                    'checked:bg-[#1E63D6] checked:border-[#1E63D6]',
                    'group-hover:border-[#1E63D6]'
                  )}
                />
                <span className="text-sm text-[#475569] group-hover:text-[#0F172A] transition-colors">
                  Lembrar-me
                </span>
              </label>
              <a
                href="#"
                className="text-sm font-medium text-[#1E63D6] hover:text-[#1550B0] transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  // TODO: Implement forgot password
                }}
              >
                Esqueci minha senha
              </a>
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants} className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                className="shadow-lg shadow-[#1E63D6]/25 hover:shadow-xl hover:shadow-[#1E63D6]/30 transition-shadow"
              >
                Entrar
              </Button>
            </motion.div>
          </form>

          {/* Footer */}
          <motion.div
            variants={itemVariants}
            className="mt-12 pt-8 border-t border-[#E2E8F0]"
          >
            <div
              className="h-0.5 w-16 mx-auto mb-5"
              style={{ background: '#D4AF37' }}
            />
            <p className="text-center text-sm text-[#94A3B8]">
              LegalClinic © 2026
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}