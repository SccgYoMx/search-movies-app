import { Component, effect } from '@angular/core';
import { MovieDetail } from "../movie-detail/movie-detail";
import { MovieStore } from '../../signals/movie.store';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-movie-search',
  imports: [
    MovieDetail,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './movie-search.html',
  styleUrl: './movie-search.scss'
})
export class MovieSearch {
  clear() {
    this.store.searchText.set('');
    this.store.movies.set([]);
  }
  private debounceTimer: any;
  constructor(public store: MovieStore) {
    effect(() => {
      const value = store.searchText();
      // Limpiar el timer anterior si el usuario sigue escribiendo
      clearTimeout(this.debounceTimer);
      // Esperar 500ms desde la última tecla
      this.debounceTimer = setTimeout(() => {
        if (value) {
          this.store.searchMovies(value, 1);
        }
      }, 500);
    });
  }

}
