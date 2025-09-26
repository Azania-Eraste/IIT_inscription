class ClasseNiveau {
  constructor({
    classeCode,
    classeDesignation,
    filiCode,
    classeSallePrinci,
    classeNomDelegue,
    modifUser,
    modifDate
  }) {
    this.classeCode = classeCode || "";
    this.classeDesignation = classeDesignation || "";
    this.filiCode = filiCode || "";
    this.classeSallePrinci = classeSallePrinci || "";
    this.classeNomDelegue = classeNomDelegue || "";
    this.modifUser = modifUser || "";
    this.modifDate = modifDate || null;
  }
}