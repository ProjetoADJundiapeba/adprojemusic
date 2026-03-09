import { Link } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

export default function Dashboard() {
  return (
    <div className="bg-background-dark text-slate-100 min-h-screen flex flex-col bg-gradient-to-b from-background-dark to-[#121212]">
      <header className="flex items-center justify-between p-6 pt-8">
        <div className="flex flex-col">
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-100">Ritmo Dinâmico</h1>
          <p className="font-body text-primary/80 text-sm font-medium">Olá, Administrador</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center justify-center gap-2 px-4 h-12 rounded-xl bg-surface-dark border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-lg">download</span>
            <span>Exportar</span>
          </button>
          <button className="flex items-center justify-center w-12 h-12 rounded-full bg-surface-dark border border-white/5 text-primary">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary overflow-hidden">
            <img alt="Admin Profile Picture" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" />
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 pb-24 overflow-y-auto">
        <section className="flex gap-4 overflow-x-auto pb-4 no-scrollbar mt-2">
          <div className="flex min-w-[140px] flex-1 flex-col gap-2 rounded-xl p-5 bg-surface-dark border border-primary/10">
            <span className="material-symbols-outlined text-primary text-2xl">group</span>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Alunos Ativos</p>
            <div className="flex items-baseline gap-2">
              <p className="font-display text-2xl font-bold text-white">128</p>
              <span className="text-emerald-400 text-xs font-bold">+5%</span>
            </div>
          </div>
          <div className="flex min-w-[140px] flex-1 flex-col gap-2 rounded-xl p-5 bg-surface-dark border border-primary/10">
            <span className="material-symbols-outlined text-primary text-2xl">school</span>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Professores</p>
            <div className="flex items-baseline gap-2">
              <p className="font-display text-2xl font-bold text-white">14</p>
              <span className="text-rose-400 text-xs font-bold">-2%</span>
            </div>
          </div>
          <div className="flex min-w-[140px] flex-1 flex-col gap-2 rounded-xl p-5 bg-surface-dark border border-primary/10">
            <span className="material-symbols-outlined text-primary text-2xl">piano</span>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Instrumentos</p>
            <div className="flex items-baseline gap-2">
              <p className="font-display text-2xl font-bold text-white">42</p>
              <span className="text-emerald-400 text-xs font-bold">+10%</span>
            </div>
          </div>
        </section>

        <h3 className="font-display text-lg font-bold text-slate-100 mt-6 mb-4 px-1">Ações Rápidas</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: 'diversity_3', label: 'Gestão de Turmas', to: '#' },
            { icon: 'badge', label: 'Corpo Docente', to: '#' },
            { icon: 'library_music', label: 'Acervo', to: '#' },
            { icon: 'payments', label: 'Financeiro', to: '/financeiro' },
            { icon: 'analytics', label: 'Relatórios', to: '#' },
            { icon: 'handshake', label: 'Patrocinadores', to: '#' },
          ].map((action, i) => (
            <Link key={i} to={action.to} className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square border border-white/5 bg-surface-dark flex flex-col items-center justify-center gap-3 p-4">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50"></div>
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl">{action.icon}</span>
              </div>
              <p className="text-white font-display font-semibold text-center text-sm">{action.label}</p>
            </Link>
          ))}
        </div>

        <div className="mt-8 mb-4">
          <Link to="/matricula" className="w-full bg-primary text-background-dark font-display font-bold py-5 rounded-xl shadow-[0_0_20px_rgba(102,252,241,0.5)] flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <span className="material-symbols-outlined font-bold">person_add</span>
            NOVA MATRÍCULA
          </Link>
        </div>
      </main>
      
      <BottomNav />
    </div>
  );
}
