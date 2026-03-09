import { Link } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

export default function Financeiro() {
  return (
    <div className="bg-background-dark font-display text-slate-100 min-h-screen pb-24">
      <header className="sticky top-0 z-10 bg-background-dark/80 backdrop-blur-md px-4 py-6 border-b border-primary/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-3xl">payments</span>
            <h1 className="text-2xl font-bold tracking-tight">Financeiro</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 bg-primary text-background-dark px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-primary/90 transition-colors shadow-lg shadow-primary/10">
              <span className="material-symbols-outlined text-sm">download</span><span>Exportar</span>
            </button>
            <button className="bg-primary/10 p-2 rounded-full text-primary hover:bg-primary/20 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
        </div>
      </header>

      <section className="px-4 py-4 overflow-x-auto no-scrollbar max-w-md mx-auto">
        <div className="flex gap-3 whitespace-nowrap pb-2">
          <button className="px-5 py-2 rounded-full text-sm font-bold border-2 border-primary bg-primary/10 text-primary transition-all">
            Este Mês
          </button>
          <button className="px-5 py-2 rounded-full text-sm font-medium border border-slate-700 bg-card-dark text-slate-400 hover:border-primary/50 transition-all">
            Últimos 30 dias
          </button>
          <button className="px-5 py-2 rounded-full text-sm font-medium border border-slate-700 bg-card-dark text-slate-400 hover:border-primary/50 transition-all">
            Últimos 90 dias
          </button>
        </div>
      </section>

      <main className="max-w-md mx-auto p-4 space-y-6">
        <section className="bg-card-dark rounded-xl p-5 border border-primary/30 relative overflow-hidden shadow-2xl shadow-primary/5">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-primary font-bold text-sm uppercase tracking-widest">DESPESAS</h3>
              <p className="text-2xl font-bold text-white mt-1">R$ 12.450,00</p>
            </div>
            <div className="bg-primary/20 p-2 rounded-lg">
              <span className="material-symbols-outlined text-primary">trophy</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400 font-medium">Despesas vs. Orçamento (R$ 12.4k)</span>
              <span className="text-primary font-bold">83%</span>
            </div>
            <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden p-0.5 border border-white/5">
              <div className="h-full bg-gradient-to-r from-primary to-cyan-400 rounded-full w-[83%] shadow-[0_0_10px_rgba(81,251,239,0.5)]"></div>
            </div>
            <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-2">
              <span className="material-symbols-outlined text-[14px] text-secondary">trending_up</span> 
              Restam <span className="text-white font-bold">R$ 2.550,00</span> para o limite do seu orçamento!
            </p>
          </div>
        </section>

        <section className="bg-card-dark rounded-xl p-5 border border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-white">Distribuição de Receita</h3>
              <p className="text-[10px] text-slate-500 font-medium">Alunos vs. Patrocinadores</p>
            </div>
            <span className="material-symbols-outlined text-primary text-xl">pie_chart</span>
          </div>
          <div className="flex items-center justify-around">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-[10px] border-purple-500/20"></div>
              <div className="absolute inset-0 rounded-full border-[10px] border-primary border-r-transparent border-b-transparent rotate-45 shadow-[0_0_15px_rgba(81,251,239,0.3)]"></div>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-bold text-white leading-none">100%</span>
                <span className="text-[8px] text-slate-500 uppercase font-bold tracking-tighter">Total</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_8px_rgba(81,251,239,0.5)]"></div>
                <div>
                  <p className="text-xs font-bold text-white">Alunos</p>
                  <p className="text-lg font-bold text-primary">70%</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]"></div>
                <div>
                  <p className="text-xs font-bold text-white">Patrocinadores</p>
                  <p className="text-lg font-bold text-purple-500">30%</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <div className="bg-card-dark rounded-xl p-4 border border-slate-800">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Pendentes</p>
            <p className="text-xl font-bold text-secondary mt-1">12</p>
            <div className="mt-2 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="bg-secondary h-full w-1/3"></div>
            </div>
          </div>
          <div className="bg-card-dark rounded-xl p-4 border border-slate-800">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Crescimento</p>
            <p className="text-xl font-bold text-primary mt-1">+5.2%</p>
            <div className="mt-2 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-3/4"></div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg">Transações Recentes</h3>
            <button className="text-primary text-sm font-medium">Ver tudo</button>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Lucas Almeida', type: 'Pix', time: 'Hoje', amount: '250,00', status: 'Pago', statusColor: 'primary', method: 'PIX', icon: 'qr_code_2' },
              { name: 'Julia Mendes', type: 'Cartão', time: 'Ontem', amount: '320,00', status: 'Pendente', statusColor: 'secondary', method: 'CARTÃO', icon: 'credit_card' },
              { name: 'Beatriz Silva', type: 'Pix', time: '2 dias atrás', amount: '180,00', status: 'Pago', statusColor: 'primary', method: 'PIX', icon: 'qr_code_2' },
            ].map((tx, i) => (
              <div key={i} className="bg-card-dark/50 p-4 rounded-xl flex items-center gap-4 border border-slate-800/50">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-800 shrink-0 border border-primary/30 flex items-center justify-center">
                  <span className="material-symbols-outlined text-slate-400">person</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-white text-sm">{tx.name}</h4>
                  <p className="text-slate-400 text-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">{tx.icon}</span> {tx.type} • {tx.time}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-white text-sm">R$ {tx.amount}</p>
                  <div className="flex gap-1 justify-end mt-1">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 px-1.5 py-0.5 rounded-full bg-slate-800 border border-slate-700">{tx.method}</span>
                    <span className={`text-[9px] font-bold uppercase tracking-wider text-${tx.statusColor} px-1.5 py-0.5 rounded-full bg-${tx.statusColor}/10 border border-${tx.statusColor}/20`}>{tx.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <div className="h-16"></div>
      </main>

      <div className="fixed bottom-24 right-6 z-20">
        <button className="bg-primary text-background-dark font-bold px-6 py-4 rounded-full flex items-center gap-2 shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-transform">
          <span className="material-symbols-outlined">add_circle</span>
          Lançar Recebimento
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
