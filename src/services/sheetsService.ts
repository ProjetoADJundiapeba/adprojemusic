/// <reference types="vite/client" />

// This service handles integration with Google Sheets via a Google Apps Script Web App.
// To use this:
// 1. Crie uma Planilha Google e dê o nome para a aba de "Matrículas".
// 2. Vá em Extensões > Apps Script.
// 3. Apague tudo e cole este código:
/*
  function doPost(e) {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Matrículas") || ss.getSheets()[0];
    var data = JSON.parse(e.postData.contents);
    
    if (data.action === "salvar_matricula") {
      var rowData = data.data;
      sheet.appendRow([
        new Date(),
        rowData.nome,
        rowData.cpf,
        rowData.telefone,
        rowData.turma,
        rowData.nivel,
        rowData.professor,
        rowData.menorIdade ? "Sim" : "Não",
        rowData.nomeResponsavel || "-",
        rowData.instrumentoProprio ? "Próprio" : "Emprestado (" + (rowData.instrumentoEmprestado || "N/A") + ")"
      ]);
      return ContentService.createTextOutput(JSON.stringify({"status": "success"}))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }
*/
// 4. Clique em Implantar > Nova Implantação.
// 5. Tipo: App da Web | Executar como: Eu | Quem tem acesso: Qualquer pessoa (mesmo anônima).
// 6. Copie a URL e coloque no menu Configurações do AI Studio como VITE_GOOGLE_SHEETS_URL.

const getSheetsUrl = () => {
  let url = import.meta.env.VITE_GOOGLE_SHEETS_URL || "";
  // Remove aspas extras e espaços que podem vir da configuração
  return url.trim().replace(/^["']|["']$/g, "");
};

export const saveToGoogleSheets = async (action: string, data: any) => {
  const SHEETS_URL = getSheetsUrl();
  console.log("Tentando enviar para:", SHEETS_URL);

  if (!SHEETS_URL || SHEETS_URL === "" || SHEETS_URL.includes("YOUR_GOOGLE_APPS_SCRIPT")) {
    const errorMsg = "A variável VITE_GOOGLE_SHEETS_URL não foi encontrada.\n\n" +
                     "Para corrigir:\n" +
                     "1. Vá no menu lateral do AI Studio (ícone de engrenagem/Settings).\n" +
                     "2. Clique em 'Environment Variables'.\n" +
                     "3. Adicione VITE_GOOGLE_SHEETS_URL com o seu link do Google Script.";
    console.error(errorMsg);
    throw new Error(errorMsg);
  }

  if (!SHEETS_URL.startsWith("https://script.google.com")) {
    throw new Error(`A URL configurada não parece ser um link válido do Google Apps Script.\n\nURL atual: ${SHEETS_URL}\n\nVerifique se você copiou o link correto de 'App da Web' (deve começar com https://script.google.com).`);
  }

  try {
    // Usamos fetch com no-cors para evitar problemas de segurança do navegador (CORS)
    // O Google Apps Script receberá isso como um POST com corpo de texto
    await fetch(SHEETS_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain",
      },
      body: JSON.stringify({ action, data }),
    });
    
    // Em modo no-cors, não conseguimos ler a resposta, mas se não deu erro de rede, o dado foi enviado
    return { success: true };
  } catch (error) {
    console.error("Erro de rede ao acessar o Google Sheets:", error);
    throw new Error("Falha na conexão. Verifique se o link da planilha está correto e se você tem internet.");
  }
};
