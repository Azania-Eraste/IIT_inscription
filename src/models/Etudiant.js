class Etudiant {
  constructor({
    etuMatricule,
    etuNom,
    etuPrenom,
    etuClasseActuel,
    etuDateNaiss,
    etuPhotoFaciale,
    etuEmail,
    etuWhatsAppNum,
    etuUrgenceNum,
    etuMoyAnGen,
    etuSoldeCourantDu,
    modifUser,
    modifDate
  }) {
    this.etuMatricule = etuMatricule || "";
    this.etuNom = etuNom || "";
    this.etuPrenom = etuPrenom || "";
    this.etuClasseActuel = etuClasseActuel || "";
    this.etuDateNaiss = etuDateNaiss || null;
    this.etuPhotoFaciale = etuPhotoFaciale || "";
    this.etuEmail = etuEmail || "";
    this.etuWhatsAppNum = etuWhatsAppNum || "";
    this.etuUrgenceNum = etuUrgenceNum || "";
    this.etuMoyAnGen = etuMoyAnGen || 0.0;
    this.etuSoldeCourantDu = etuSoldeCourantDu || 0.0;
    this.modifUser = modifUser || "";
    this.modifDate = modifDate || null;
  }

  getFullName() {
    return `${this.etuNom} ${this.etuPrenom}`;
  }

  hasDebt() {
    return this.etuSoldeCourantDu > 0;
  }
}
