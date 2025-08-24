import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MovieSearch } from "./pages/movie-search/movie-search";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MovieSearch],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('search-movies-app');
}
