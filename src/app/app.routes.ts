import { Routes } from '@angular/router';
import { EventDetails } from './components/event-details/event-details';
import { EventList } from './components/event-list/event-list';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  // pathMatch 'full' : rediriger seulement si l'URL est entièrement vide
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventList, title: 'Événements | EventHub' },
  { path: 'events/:id', component: EventDetails, title: 'Détail | EventHub' },
  {
    path: 'about',
    // Lazy loading : le fichier de la page est téléchargé à la première visite
    loadComponent: () => import('./components/about/about').then((m) => m.About),
    title: 'À propos | EventHub',
  },
  // Toujours en dernier : ** accepte n'importe quelle URL
  { path: '**', component: NotFound, title: 'Page introuvable | EventHub' },
];
