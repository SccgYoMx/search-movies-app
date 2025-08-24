import { Component } from '@angular/core';
import { MovieDetail } from "../movie-detail/movie-detail";

@Component({
  selector: 'app-movie-search',
  imports: [MovieDetail],
  templateUrl: './movie-search.html',
  styleUrl: './movie-search.scss'
})
export class MovieSearch {

}
