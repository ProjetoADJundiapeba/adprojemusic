import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="bg-[#F9F8F6] font-inter text-[#1C1C1C] antialiased min-h-screen flex flex-col items-center justify-center p-6 selection:bg-[#00FFFF]/20">
      <main className="w-full max-w-[400px] flex flex-col justify-center space-y-12 transition-all duration-500 relative z-10">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#00FFFF]/10 text-[#00FFFF] mb-4">
            <span className="material-symbols-outlined text-4xl">bolt</span>
          </div>
          <h1 className="font-heading text-[32px] font-semibold text-[#1C1C1C] tracking-tight leading-tight">Ritmo Dinâmico</h1>
          <p className="text-[#8C8C8C] text-sm font-medium">Sincronia e movimento constante</p>
        </div>

        <form className="space-y-6 w-full flex flex-col" onSubmit={handleLogin}>
          <div className="relative w-full">
            <input className="peer block w-full h-[56px] rounded-full border border-[#E5E5E5] bg-white px-6 pt-5 pb-2 text-base text-[#1C1C1C] placeholder-transparent focus:border-[#00FFFF] focus:ring-0 focus:outline-none transition-colors" id="email" placeholder="E-mail" required type="email" />
            <label className="absolute left-6 top-4 z-10 origin-[0] -translate-y-3 scale-75 transform text-sm text-[#8C8C8C] duration-200 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-3 peer-focus:scale-75 pointer-events-none" htmlFor="email">E-mail</label>
          </div>
          <div className="relative w-full">
            <input className="peer block w-full h-[56px] rounded-full border border-[#E5E5E5] bg-white px-6 pt-5 pb-2 text-base text-[#1C1C1C] placeholder-transparent focus:border-[#00FFFF] focus:ring-0 focus:outline-none transition-colors" id="password" placeholder="Senha" required type="password" />
            <label className="absolute left-6 top-4 z-10 origin-[0] -translate-y-3 scale-75 transform text-sm text-[#8C8C8C] duration-200 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-3 peer-focus:scale-75 pointer-events-none" htmlFor="password">Senha</label>
          </div>

          <button className="w-full h-[56px] mt-2 rounded-full bg-[#00FFFF] font-bold text-base flex items-center justify-center shadow-[4px_4px_0px_#1C1C1C] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_#1C1C1C] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all duration-150 text-black" type="submit">
            <span>Entrar</span>
          </button>

          <div className="text-center pt-4">
            <a className="text-sm font-medium text-[#8C8C8C] hover:text-[#1C1C1C] transition-colors" href="#">Esqueceu a senha?</a>
          </div>
        </form>
      </main>
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#00FFFF]/20 blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#00FFFF]/20 blur-3xl"></div>
      </div>
    </div>
  );
}
