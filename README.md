# EventHub

Application Angular qui présente les activités d'une association étudiante : consulter la liste, filtrer par catégorie, ouvrir un détail et gérer ses favoris. Tout se passe côté client, sans API ni base de données.

## Versions utilisées

| Outil | Version |
| --- | --- |
| Angular et Angular CLI | 21.2 |
| TypeScript | 5.9 |
| Node.js | 22.24 |
| npm | 10.9 |

## Installation et lancement

```bash
npm install
npx ng serve
```

Ouvrir ensuite <http://localhost:4200>. Pour la version de production : `npx ng build`.

## Structure

```
src/app/
├── app.ts / app.html       composant racine (menu + router-outlet)
├── app.config.ts           routeur et format français
├── app.routes.ts           routes
├── models/event-item.ts    interface EventItem
├── data/events.data.ts     les 7 événements et les catégories
└── components/
    ├── header/
    ├── event-list/
    ├── event-card/
    ├── event-details/
    ├── about/
    └── not-found/
```

## Rôle des composants

- **Header** : affiche le nom de l'application et le menu. Le lien de la page active est mis en évidence.
- **EventList** : composant parent, il possède les Signals (événements, catégorie choisie, favoris). Il affiche une carte par événement filtré.
- **EventCard** : affiche un événement reçu avec `input()`. Il signale le clic sur le bouton favori avec `output()`, sans modifier lui-même les favoris.
- **EventDetails** : lit l'identifiant dans l'URL et affiche l'événement correspondant, ou un message s'il n'existe pas.
- **NotFound** : s'affiche pour toute URL inconnue et propose de revenir à la liste.
- **About** : présente l'application. Cette page est chargée en différé avec `loadComponent()`.

## Fonctionnalités réalisées

- Liste de 7 événements, avec un message quand elle est vide
- Filtre par catégorie
- Ajout et retrait de favoris, avec compteur ; ils sont conservés dans le navigateur (`localStorage`)
- Page de détail avec route paramétrée
- Redirection de l'URL vide, page introuvable, lien actif, lazy loading de `/about`
- Interface adaptée à l'ordinateur et au téléphone

## Cas de test

| Cas | Manipulation | Résultat attendu |
| --- | --- | --- |
| Affichage initial | Ouvrir `/` | Redirection vers `/events`, 7 cartes |
| Filtre | Cliquer sur « Atelier » | 2 cartes |
| Liste vide | Cliquer sur « Rencontre » | « Aucun événement disponible » |
| Favoris | Ajouter puis retirer un favori | Le bouton et le compteur changent |
| Détail | Cliquer sur « Voir les détails » | La page de cet événement |
| Identifiant inexistant | Ouvrir `/events/999` | « Événement introuvable » |
| Lien actif | Passer d'une page à l'autre | Le lien courant est souligné |
| URL inconnue | Ouvrir `/nimporte` | « Page introuvable » |
| Lazy loading | Onglet Network, puis « À propos » | Un fichier `chunk-….js` se charge à la première visite |

## Captures d'écran

![Liste des événements avec deux favoris](docs/liste.png)

![Détail d'un événement](docs/detail.png)

![Filtre sans résultat](docs/liste-vide.png)

![Affichage sur téléphone](docs/mobile.png)
