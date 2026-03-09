import { Link, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface-dark border-t border-white/5 px-6 pb-6 pt-3 z-50">
      <div className="flex justify-around items-center max-w-lg mx-auto">
        <Link to="/" className={`flex flex-col items-center gap-1 ${location.pathname === '/' ? 'text-primary' : 'text-primary/40 hover:text-primary/80'}`}>
          <div className="flex h-8 items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.1em]">Início</p>
        </Link>
        <Link to="/financeiro" className={`flex flex-col items-center gap-1 ${location.pathname === '/financeiro' ? 'text-primary' : 'text-primary/40 hover:text-primary/80'}`}>
          <div className="flex h-8 items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: location.pathname === '/financeiro' ? "'FILL' 1" : "'FILL' 0" }}>bar_chart</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.1em]">Relatórios</p>
        </Link>
        <Link to="/perfil" className={`flex flex-col items-center gap-1 ${location.pathname === '/perfil' ? 'text-primary' : 'text-primary/40 hover:text-primary/80'}`}>
          <div className="flex h-8 items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: location.pathname === '/perfil' ? "'FILL' 1" : "'FILL' 0" }}>person</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.1em]">Perfil</p>
        </Link>
      </div>
    </nav>
  );
}
