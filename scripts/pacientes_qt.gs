function onEdit(e) {

  const sheet = e.source.getActiveSheet();
  const row = e.range.getRow();
  const col = e.range.getColumn();

  if (row == 1) return;

  const agora = new Date();
  const valor = (e.value || "").trim();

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