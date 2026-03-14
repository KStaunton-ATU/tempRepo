import { Component, inject } from '@angular/core';
import { MovieDetails } from '../models/moviedetails.interface';
import { MovieapiService } from '../movieapi-service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  movieService = inject(MovieapiService);
  title = '';

  submit() {
    if (this.title.length > 0) {//input cannot be empty
      this.movieService.getMovies(this.title, 1);//Get the first page of results(first 10 results)
    }
  }

}
