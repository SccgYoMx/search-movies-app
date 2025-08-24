import { Component } from '@angular/core';
import { MovieStore } from '../../signals/movie.store';

@Component({
  selector: 'app-movie-detail',
  imports: [],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.scss'
})
export class MovieDetail {
  constructor(public store: MovieStore) { }
}
