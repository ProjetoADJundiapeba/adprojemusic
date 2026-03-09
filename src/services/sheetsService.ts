/// <reference types="vite/client" />

// This service handles integration with Google Sheets via a Google Apps Script Web App.
// To use this:
// 1. Create a Google Sheet.
// 2. Go to Extensions > Apps Script.
// 3. Paste the following code:
/*
  function doPost(e) {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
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
        rowData.professor
      ]);
      return ContentService.createTextOutput(JSON.stringify({"status": "success"})).setMimeType(ContentService.MimeType.JSON);
    }
  }
*/
// 4. Deploy > New Deployment > Web App. Execute as: Me. Who has access: Anyone.
// 5. Copy the Web App URL and set it as VITE_GOOGLE_SHEETS_URL in your .env file.

const SHEETS_URL = import.meta.env.VITE_GOOGLE_SHEETS_URL;

export const saveToGoogleSheets = async (action: string, data: any) => {
  if (!SHEETS_URL) {
    console.warn("VITE_GOOGLE_SHEETS_URL is not set. Mocking save to Google Sheets:", data);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, mocked: true };
  }

  try {
    const response = await fetch(SHEETS_URL, {
      method: "POST",
      mode: "no-cors", // Required to bypass CORS issues with simple Apps Script web apps
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ action, data }),
    });
    
    // no-cors mode means we can't read the response body, but if it didn't throw, it likely succeeded.
    return { success: true };
  } catch (error) {
    console.error("Error saving to Google Sheets:", error);
    throw error;
  }
};
