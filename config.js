/* Buro-N — instellingen van de site. Vul de links in zodra de diensten klaarstaan.
   Laat een waarde leeg ('') zolang ze niet bestaat: de site toont dan een terugvaloptie (mail of telefoon). */
window.BURO_N_CONFIG = {
  // Formulierdienst voor offerte- en afspraakaanvragen, bv. 'https://formspree.io/f/abcdwxyz'
  formEndpoint: 'https://formspree.io/f/xvkrbgvd',

  // Google Agenda afsprakenpagina (optioneel). Ingevuld = die agenda vervangt de eigen aanvraagkalender, na toestemming voor externe diensten.

  bookingsUrl: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3T_0DHUJZrpwl5xoiL7LKilutoGAhn3b7eNnHt8ersZBVWYJPIGZRQ7l9nc4uB_l1hVykI9Bbo?gv=true',

  // Google Drive-link (bv. een Google Formulier met bestandsupload of een gedeelde map) waar klanten plannen opladen
  uploadUrl: '',

  // Klantenzone: link naar Google Drive
  klantenzoneUrl: '',

  // Hoe lang de cookiekeuze bewaard blijft (dagen)
  cookieDays: 182,

  email: 'nicolas@buro-n.be',
  telefoon: '+32471249247'
};
