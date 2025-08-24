import { Injectable, signal } from '@angular/core';
import { BasicInformationMovie } from '../models/basicInformationMovie.interface';
import { DetailInformationMovie } from '../models/detailInformationMovie.interface';
import { MovieServices } from '../services/movie-services';

@Injectable({
  providedIn: 'root'
})
export class MovieStore {
  movies = signal<BasicInformationMovie[]>([]);
  totalResults = signal<number>(0);
  movieDetail = signal<DetailInformationMovie | null>(null);
  currentPage = signal<number>(1);
  searchText = signal<string>('');

  constructor(private movieService: MovieServices) { }

  searchMovies(title: string, page: number = 1) {
    this.movieService.searchMovies(title, page).subscribe({
      next: (response) => {
        this.movies.set(response.Search);
        this.totalResults.set(Number(response.totalResults));
        this.currentPage.set(page);
        this.searchText.set(title);
      },
      error: (error) => {
        console.error('Error fetching movies:', error);
        this.movies.set([]);
        this.totalResults.set(0);
      }
    });
  }

  getMovieDetails(name: string) {
    this.movieService.getMovieDetails(name).subscribe({
      next: (response) => {
        this.movieDetail.set(response);
      },
      error: (error) => {
        console.error('Error fetching movie details:', error);
        this.movieDetail.set(null);
      }
    });
  }

  clearMovieDetails() {
    this.movieDetail.set(null);
  }
}
