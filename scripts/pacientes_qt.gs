function onEdit(e) {

  const sheet = e.source.getActiveSheet();
  const row = e.range.getRow();
  const col = e.range.getColumn();

  if (row == 1) return;

  const agora = new Date();
  const valor = (e.value || "").trim();

  // Coluna B - Validar horário
  const primeiraColuna = e.range.getColumn();
  const ultimaColuna = e.range.getLastColumn();

  if (primeiraColuna <= 2 && ultimaColuna >= 2) {

    const primeiraLinha = Math.max(row, 2);
    const ultimaLinha = e.range.getLastRow();
    let entradaInvalida = false;

    for (let i = primeiraLinha; i <= ultimaLinha; i++) {

      const celula = sheet.getRange(i, 2);
      const horario = celula.getValue();

      if (horario === "") continue;

      const horarioValido =
        (typeof horario === "number" &&
         horario >= 0 &&
         horario < 1) ||

        (horario instanceof Date &&
         Utilities.formatDate(
           horario,
           ss.getSpreadsheetTimeZone(),
           "yyyy-MM-dd"
         ) === "1899-12-30");

      if (!horarioValido) {
        celula.clearContent();
        entradaInvalida = true;
      }

    }

    if (entradaInvalida) {
      ss.toast(
        "Informe somente um horário válido no formato HH:MM:SS.",
        "Entrada inválida",
        5
      );
    }

  }

  // Coluna D
  if (col == 4) {

    if (valor) {

      if (!sheet.getRange(row,1).getValue()) {

        sheet.getRange(row,1)
          .setValue(agora)
          .setNumberFormat("dd/MM/yyyy");

        sheet.getRange(row,2)
          .setValue(agora)
          .setNumberFormat("HH:mm:ss");

      }

    } else {

      sheet.getRange(row,1).clearContent();
      sheet.getRange(row,2).clearContent();
      sheet.getRange(row,11).clearContent();

    }

  }

  // Coluna I
  if (col == 9) {

    const j = sheet.getRange(row,10);

    valor
      ? !j.getValue() &&
        j.setValue(agora).setNumberFormat("HH:mm:ss")
      : j.clearContent();

  }

  // Coluna H
  if (col == 8) {

    const k = sheet.getRange(row,11);

    ["11° - Recep","Suspenso","Não esperou","Remarcou"].includes(valor)
      ? !k.getValue() &&
        k.setValue(agora).setNumberFormat("HH:mm:ss")
      : k.clearContent();

  }

    //Coluna  G
  if (col == 7) {

    const g = sheet.getRange(row,11);

    ["1° Consulta. Depois qt"].includes(valor)
      ? !g.getValue() &&
        g.setValue(agora).setNumberFormat("HH:mm:ss")
      : g.clearContent();

  }

}