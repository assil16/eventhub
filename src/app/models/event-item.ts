// Forme d'un événement. On évite le nom « Event », déjà pris par le navigateur (clics, clavier...).
export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string; // chaîne ISO : AAAA-MM-JJ
  place: string;
  price: number; // en dinars, 0 = gratuit
  imageUrl: string;
  description: string;
}
