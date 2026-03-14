import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MovieDetails, SearchResults, MovieResults } from './models/moviedetails.interface';
import { take } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class MovieapiService {
  private _http=inject(HttpClient);
  private _baseUrl = 'https://www.omdbapi.com/';
  private _apiKey = 'bd96431';
  public movie = signal<MovieDetails | null>(null);//Either interface object or Null(default null)
  public movies = signal<MovieResults[]>([]);

  //for pagination
  public totalResults = signal<number>(0);
  public maxPages = signal<number>(0);
  public currentPage = signal<number>(1);
  public searchInput = signal<string>(''); // needed to re-run searches

  getMovie(title: string) {
    //const url = this._baseUrl + "?t=" + title + "&apikey=" + this._apiKey;
    const url = `${this._baseUrl}?i=${title}&apikey=${this._apiKey}`;//search by ID


    this._http.get<MovieDetails>(url)//call the api
      .pipe(take(1))
      .subscribe(data => {
        this.movie.set(data);
      });
    }

  getMovies(title: string, pageNum: Number) {
    const url = `${this._baseUrl}?s=${title}&apikey=${this._apiKey}&page=${pageNum}`;//search by name, return collection, specify pagination Num
    this.searchInput.set(title);//for next/prev buttons

    this._http.get<SearchResults>(url)//call the api
      .pipe(take(1))
      .subscribe(data => {
        this.movies.set(data.Search);
        console.log(this.movies());
        this.totalResults.set(Number(data.totalResults));//interface takes totalResults as string. Cast to Number
        this.maxPages.set(Math.ceil(Number(data.totalResults) / 10));//round up to nearest integer
      });
    }
    
  nextPage() {
    let nextPageNum = this.currentPage() + 1;
    
    if (nextPageNum <= this.maxPages()) {
      this.currentPage.set(nextPageNum);
      this.getMovies(this.searchInput(), nextPageNum);
    }
  }
  
  previousPage() {
    let prevPageNum = this.currentPage() - 1;
    
    if (prevPageNum >= 1) {
      this.currentPage.set(prevPageNum);
      this.getMovies(this.searchInput(), prevPageNum);
    }
  }
}
