import { EventItem } from '../models/event-item';

// Données partagées par EventList (la liste) et EventDetails (le détail).
export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2027-01-16',
    place: 'Campus, salle B12',
    price: 0,
    imageUrl: 'assets/typescript.svg',
    description:
      'Découverte de TypeScript : types, interfaces et classes. Apportez votre ordinateur, aucun niveau préalable n’est demandé.',
  },
  {
    id: 2,
    title: 'Conférence Intelligence artificielle',
    category: 'Conférence',
    date: '2027-01-28',
    place: 'Grand amphithéâtre',
    price: 10,
    imageUrl: 'assets/ia.svg',
    description:
      'Des ingénieurs présentent des usages concrets de l’apprentissage automatique, puis répondent aux questions du public.',
  },
  {
    id: 3,
    title: 'Tournoi de football à 5',
    category: 'Sport',
    date: '2027-02-06',
    place: 'Terrain municipal',
    price: 5,
    imageUrl: 'assets/football.svg',
    description:
      'Tournoi amical ouvert à toutes les filières. Équipes de cinq joueurs plus deux remplaçants, matchs de vingt minutes.',
  },
  {
    id: 4,
    title: 'Atelier Angular et Signals',
    category: 'Atelier',
    date: '2027-02-13',
    place: 'Campus, salle C04',
    price: 15,
    imageUrl: 'assets/angular.svg',
    description:
      'Construisez une petite application standalone et apprenez à gérer son état avec signal(), computed() et update().',
  },
  {
    id: 5,
    title: 'Conférence Cybersécurité',
    category: 'Conférence',
    date: '2027-02-25',
    place: 'Grand amphithéâtre',
    price: 0,
    imageUrl: 'assets/securite.svg',
    description:
      'Mots de passe, hameçonnage, mises à jour : les bons réflexes pour protéger ses comptes et ses projets.',
  },
  {
    id: 6,
    title: 'Course du campus',
    category: 'Sport',
    date: '2027-03-07',
    place: 'Entrée principale',
    price: 0,
    imageUrl: 'assets/course.svg',
    description:
      'Un parcours de cinq kilomètres à courir ou à marcher, seul ou en groupe. Ravitaillement prévu à l’arrivée.',
  },
  {
    id: 7,
    title: 'Hackathon 24 h',
    category: 'Compétition',
    date: '2027-03-20',
    place: 'Espace innovation',
    price: 20,
    imageUrl: 'assets/hackathon.svg',
    description:
      'Vingt-quatre heures pour imaginer et présenter un prototype en équipe devant un jury. Repas compris.',
  },
];

// « Rencontre » n'a volontairement aucun événement : ce filtre permet de voir le bloc @empty.
export const CATEGORIES: string[] = [
  'Tous',
  'Atelier',
  'Conférence',
  'Sport',
  'Compétition',
  'Rencontre',
];
