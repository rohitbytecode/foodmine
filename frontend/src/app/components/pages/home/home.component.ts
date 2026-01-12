import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { FoodService } from 'src/app/services/food.service';
import { Food } from 'src/app/shared/models/Food';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { SearchComponent } from 'src/app/components/partials/search/search.component';
import { TagsComponent } from 'src/app/components/partials/tags/tags.component';
import { NotFoundComponent } from 'src/app/components/partials/not-found/not-found.component';
import { StarRatingComponent } from 'src/app/components/partials/star-rating/star-rating.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink, SearchComponent, TagsComponent, NotFoundComponent, StarRatingComponent]
})
export class HomeComponent {

  foods:Food[] = [];

  constructor(private foodService:FoodService, activatedRoute:ActivatedRoute) {
    let foodsObservable: Observable<Food[]>;
    activatedRoute.params.subscribe((params) => {
      if(params.searchTerm) {
        foodsObservable = this.foodService.getAllFoodsBySearchTerm(params.searchTerm);
      } else if(params.tag) {
        foodsObservable = this.foodService.getAllFoodsByTag(params.tag)
      } else {
        foodsObservable = foodService.getAll();
      }

      foodsObservable.subscribe((serverFoods) => {
        this.foods = serverFoods;
      })
      
    })
  }

}
