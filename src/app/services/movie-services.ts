import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ResponseSearch } from '../models/responseSearch.interface';
import { Observable } from 'rxjs';
import { DetailInformationMovie } from '../models/detailInformationMovie.interface';

@Injectable({
  providedIn: 'root'
})
export class MovieServices {
  url: string = environment.omdbUrlWithApiKey;
  constructor(private http: HttpClient) { }

  searchMovies(title: string, page: number = 1): Observable<ResponseSearch> {
    return this.http.get<ResponseSearch>(`${this.url}&r=json&type=movie&s=${title}&page=${page}}`);
  }

  getMovieDetails(name: string): Observable<DetailInformationMovie> {
    return this.http.get<any>(`${this.url}&t=${name}&plot=full`);
  }

}
