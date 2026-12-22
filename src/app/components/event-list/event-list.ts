import { Component, computed, signal } from '@angular/core';
import { CATEGORIES, EVENTS } from '../../data/events.data';
import { EventItem } from '../../models/event-item';
import { EventCard } from '../event-card/event-card';

const STORAGE_KEY = 'eventhub-favorites';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  protected readonly categories = CATEGORIES;

 
  protected readonly events = signal<EventItem[]>(EVENTS);
  protected readonly selectedCategory = signal('Tous');
  protected readonly favorites = signal<number[]>(this.readFavorites());

 
  protected readonly favoritesCount = computed(() => this.favorites().length);
  protected readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    return category === 'Tous'
      ? this.events()
      : this.events().filter((event) => event.category === category);
  });

  protected selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  
  protected toggleFavorite(id: number): void {
    this.favorites.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
    this.saveFavorites();
  }

  protected clearFavorites(): void {
    this.favorites.set([]);
    this.saveFavorites();
  }

  
  private readFavorites(): number[] {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      return Array.isArray(saved)
        ? EVENTS.map((event) => event.id).filter((id) => saved.includes(id))
        : [];
    } catch {
      return [];
    }
  }

  private saveFavorites(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.favorites()));
    } catch {
    
    }
  }
}
