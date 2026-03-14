import { Component, inject, input } from '@angular/core';
import { MovieapiService } from '../movieapi-service';
import { Location } from '@angular/common';//for back button

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  movieService=inject(MovieapiService);

  protected id = input.required<string>();
  private location = inject(Location);

  ngOnInit() {
    let movieID = this.id();
    this.movieService.getMovie(movieID);
  }

  returnToResults() {
    this.location.back();
  }

}
