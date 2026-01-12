import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { CartService } from 'src/app/services/cart.service';
import { FoodService } from 'src/app/services/food.service';
import { Food } from 'src/app/shared/models/Food';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { StarRatingComponent } from 'src/app/components/partials/star-rating/star-rating.component';
import { TitleComponent } from 'src/app/components/partials/title/title.component';
import { DefaultButtonComponent } from 'src/app/components/partials/default-button/default-button.component';
import { NotFoundComponent } from 'src/app/components/partials/not-found/not-found.component';

@Component({
  selector: 'app-food-page',
  templateUrl: './food-page.component.html',
  styleUrls: ['./food-page.component.css'],
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink, StarRatingComponent, TitleComponent, DefaultButtonComponent, NotFoundComponent]
})
export class FoodPageComponent {

  food!: Food;

  constructor(activatedRoute: ActivatedRoute, foodService: FoodService, private cartService: CartService, private router: Router) {
    let foodsObservable: Observable<Food>;
    activatedRoute.params.subscribe((params) => {
      if(params.id)
      {
        foodsObservable = foodService.getFoodById(params.id);
      }

      foodsObservable.subscribe((serverFood) => {
        this.food = serverFood;
      })

    })
  }

  addToCart() {
    this.cartService.addToCart(this.food); 
    this.router.navigateByUrl('/cart-page');   
  }
}
