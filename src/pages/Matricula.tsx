import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveToGoogleSheets } from '../services/sheetsService';

export default function Matricula() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    telefone: '',
    menorIdade: false,
    nomeResponsavel: '',
    cpfResponsavel: '',
    turma: '',
    nivel: 'Iniciante',
    professor: '',
    instrumentoProprio: false,
    instrumentoEmprestado: '',
    idTombamento: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const getCleanUrl = () => {
    const url = import.meta.env.VITE_GOOGLE_SHEETS_URL || "";
    return url.trim().replace(/^["']|["']$/g, "");
  };
  
  const cleanUrl = getCleanUrl();
  const isConfigured = !!cleanUrl && !cleanUrl.includes("YOUR_GOOGLE_APPS_SCRIPT") && cleanUrl.startsWith("https://script.google.com");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async () => {
    if (!formData.nome || !formData.cpf) {
      alert('Por favor, preencha pelo menos o nome e o CPF.');
      return;
    }

    setIsSubmitting(true);
    try {
      await saveToGoogleSheets('salvar_matricula', formData);
      alert('✅ Matrícula enviada!\n\nAs informações foram enviadas para a sua Planilha Google. Verifique se os dados apareceram lá.');
      navigate('/');
    } catch (error: any) {
      console.error(error);
      alert('❌ Erro ao enviar: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0f2321] text-slate-100 min-h-screen flex flex-col font-display">
      <header className="sticky top-0 z-50 bg-[#0f2321]/80 backdrop-blur-md border-b border-border-dark px-4 py-4">
        <div className="flex items-center justify-between max-w-2xl mx-auto w-full">
          <button onClick={() => navigate(-1)} className="text-slate-100 p-2 hover:bg-surface-dark rounded-full transition-colors">
            <span className="material-symbols-outlined block">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight">Fluxo de Matrícula</h1>
          <button className="text-slate-100 p-2 hover:bg-surface-dark rounded-full transition-colors">
            <span className="material-symbols-outlined block">help_outline</span>
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto p-4 space-y-8">
        {!isConfigured && (
          <div className="bg-amber-500/10 border border-amber-500/50 rounded-xl p-4 flex gap-3 items-start">
            <span className="material-symbols-outlined text-amber-500">warning</span>
            <div className="space-y-1">
              <p className="text-sm font-bold text-amber-500">Configuração Pendente</p>
              <p className="text-xs text-slate-300 leading-relaxed">
                A URL da planilha não foi detectada. Vá em <b>Settings &gt; Environment Variables</b> e adicione <b>VITE_GOOGLE_SHEETS_URL</b> com o link do seu Google Script.
              </p>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <div className="flex justify-between items-center px-2">
            <span className="text-sm font-semibold text-primary">Passo 1 de 3</span>
            <span className="text-xs uppercase tracking-widest text-slate-400">Dados Pessoais</span>
          </div>
          <div className="h-2 w-full bg-surface-dark rounded-full overflow-hidden">
            <div className="h-full bg-primary w-1/3 transition-all duration-500 shadow-[0_0_10px_rgba(102,252,241,0.5)]"></div>
          </div>
        </div>

        <div className="space-y-10 pb-24">
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">person</span>
              <h2 className="text-xl font-bold">Informações do Aluno</h2>
            </div>
            <div className="grid gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium px-1">Nome Completo</label>
                <input name="nome" value={formData.nome} onChange={handleChange} className="w-full bg-surface-dark border-border-dark rounded-full h-14 px-6 focus:ring-primary focus:border-primary transition-all" placeholder="Ex: João Silva" type="text" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium px-1">CPF</label>
                  <input name="cpf" value={formData.cpf} onChange={handleChange} className="w-full bg-surface-dark border-border-dark rounded-full h-14 px-6 focus:ring-primary focus:border-primary transition-all" placeholder="000.000.000-00" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium px-1">Telefone / WhatsApp</label>
                  <input name="telefone" value={formData.telefone} onChange={handleChange} className="w-full bg-surface-dark border-border-dark rounded-full h-14 px-6 focus:ring-primary focus:border-primary transition-all" placeholder="(00) 00000-0000" type="tel" />
                </div>
              </div>

              <div className="p-5 bg-primary/5 border border-primary/20 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-primary">info</span>
                    <p className="text-sm font-medium">O aluno é menor de idade?</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" name="menorIdade" checked={formData.menorIdade} onChange={handleChange} className="sr-only peer" />
                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                
                {formData.menorIdade && (
                  <div className="space-y-4 pt-2">
                    <input name="nomeResponsavel" value={formData.nomeResponsavel} onChange={handleChange} className="w-full bg-[#0f2321]/50 border-border-dark rounded-full h-12 px-6 text-sm" placeholder="Nome do Responsável" type="text" />
                    <input name="cpfResponsavel" value={formData.cpfResponsavel} onChange={handleChange} className="w-full bg-[#0f2321]/50 border-border-dark rounded-full h-12 px-6 text-sm" placeholder="CPF do Responsável" type="text" />
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="space-y-6 pt-6 border-t border-border-dark">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-slate-400">school</span>
              <h2 className="text-xl font-bold text-slate-400">Dados Acadêmicos</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium px-1">Turma</label>
                <select name="turma" value={formData.turma} onChange={handleChange} className="w-full bg-surface-dark border-border-dark rounded-full h-14 px-6 appearance-none">
                  <option value="">Selecione</option>
                  <option value="T1">Turma 1 - Seg/Qua</option>
                  <option value="T2">Turma 2 - Ter/Qui</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium px-1">Nível</label>
                <select name="nivel" value={formData.nivel} onChange={handleChange} className="w-full bg-surface-dark border-border-dark rounded-full h-14 px-6 appearance-none">
                  <option value="Iniciante">Iniciante</option>
                  <option value="Intermediário">Intermediário</option>
                  <option value="Avançado">Avançado</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium px-1">Professor</label>
                <select name="professor" value={formData.professor} onChange={handleChange} className="w-full bg-surface-dark border-border-dark rounded-full h-14 px-6 appearance-none">
                  <option value="">Selecione</option>
                  <option value="Carlos">Carlos (Piano)</option>
                  <option value="Ana">Ana (Violão)</option>
                </select>
              </div>
            </div>
          </section>

          <section className="space-y-6 pt-6 border-t border-border-dark">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-slate-400">piano</span>
              <h2 className="text-xl font-bold text-slate-400">Patrimônio</h2>
            </div>
            <div className="flex items-center justify-between p-4 bg-surface-dark rounded-2xl">
              <div className="flex flex-col">
                <span className="font-medium">Possui instrumento próprio?</span>
                <span className="text-xs text-slate-400">Marque se já tem o equipamento em casa</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="instrumentoProprio" checked={formData.instrumentoProprio} onChange={handleChange} className="sr-only peer" />
                <div className="w-14 h-7 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            {!formData.instrumentoProprio && (
              <div className="space-y-4">
                <p className="text-sm font-medium px-1">Instrumento Emprestado</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select name="instrumentoEmprestado" value={formData.instrumentoEmprestado} onChange={handleChange} className="w-full bg-surface-dark border-border-dark rounded-full h-14 px-6 appearance-none text-slate-400">
                    <option value="">Selecione o Instrumento</option>
                    <option value="Violão Yamaha">Violão Yamaha</option>
                    <option value="Teclado Casio">Teclado Casio</option>
                  </select>
                  <input name="idTombamento" value={formData.idTombamento} onChange={handleChange} className="w-full bg-surface-dark border-border-dark rounded-full h-14 px-6 text-slate-400" placeholder="ID de Tombamento" type="text" />
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-[#0f2321]/90 backdrop-blur-xl border-t border-border-dark p-4 z-50">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button className="flex-1 bg-surface-dark text-slate-100 font-bold py-4 rounded-full hover:opacity-90 transition-all">
            Salvar Rascunho
          </button>
          <button onClick={handleSubmit} disabled={isSubmitting} className="flex-[1.5] bg-primary text-background-dark font-black py-4 rounded-full shadow-[0_10px_20px_rgba(102,252,241,0.3)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-70">
            <span>{isSubmitting ? 'Salvando...' : 'Confirmar Matrícula'}</span>
            {!isSubmitting && <span className="material-symbols-outlined">check_circle</span>}
          </button>
        </div>
      </footer>
    </div>
  );
}
