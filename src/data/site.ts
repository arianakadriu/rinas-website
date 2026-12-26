export const cities = ['Mitrovicë', 'Prishtinë', 'Gjakovë', 'Pejë', 'Prizren', 'Ferizaj'];

/* accepted = të pranuar nga RINAS, total = të pranuar gjithsej.
   Animacioni ka saktësisht 165 qeliza: nëse shuma e "accepted" ndryshon,
   duhet përshtatur edhe src/scripts/main.js (N dhe SHAPE). */
export const results: { name: string; accepted: number; total?: number }[] = [
  { name: 'Mjekësi e Përgjithshme', accepted: 102, total: 158 },
  { name: 'Stomatologji', accepted: 34, total: 62 },
  { name: 'Farmaci', accepted: 13, total: 38 },
  { name: 'Fizioterapi', accepted: 9 },
  { name: 'Infermieri', accepted: 7 },
];

export const contact = {
  phone: '+38348629329',
  phoneLabel: '+383 48 629 329',
  whatsapp: 'https://wa.me/38348629329',
  email: 'rinasojq@gmail.com',
  address: 'Rr. UÇK, Mitrovicë',
  instagram: 'https://www.instagram.com/rinas_org/',
  facebook: 'https://www.facebook.com/RINAS.org',
};
