/* Buro-N — instellingen van de site. Vul de links in zodra de diensten klaarstaan.
   Laat een waarde leeg ('') zolang ze niet bestaat: de site toont dan een terugvaloptie (mail of telefoon). */
window.BURO_N_CONFIG = {
  // Formulierdienst voor offerte- en afspraakaanvragen, bv. 'https://formspree.io/f/abcdwxyz'
  formEndpoint: '',

  // Microsoft Bookings-pagina. Is dit ingevuld, dan toont de site de Bookings-agenda (na toestemming voor cookies)
  // in plaats van de eigen aanvraagkalender. Bv. 'https://outlook.office.com/book/BuroN@buro-n.be/'
  bookingsUrl: '',

  // OneDrive-bestandsaanvraag ("Bestanden aanvragen"): link waar klanten plannen veilig kunnen opladen
  uploadUrl: '',

  // Klantenzone: SharePoint- of OneDrive-link waar klanten zich aanmelden
  klantenzoneUrl: '',

  // Hoe lang de cookiekeuze bewaard blijft (dagen)
  cookieDays: 182,

  email: 'nicolas@buro-n.be',
  telefoon: '+32471249247'
};
