import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FoodService } from 'src/app/services/food.service';
import { Food } from 'src/app/shared/models/Food';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { TitleComponent } from 'src/app/components/partials/title/title.component';
import { SearchComponent } from 'src/app/components/partials/search/search.component';
import { NotFoundComponent } from 'src/app/components/partials/not-found/not-found.component';

@Component({
  selector: 'app-foods-admin-page',
  templateUrl: './foods-admin-page.component.html',
  styleUrls: ['./foods-admin-page.component.css'],
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink, TitleComponent, SearchComponent, NotFoundComponent]
})
export class FoodsAdminPageComponent {


  foods: Food[] = [];

  searchTerm = '';

  constructor(activatedRoute: ActivatedRoute, private foodService: FoodService, private toastrService: ToastrService) {
    activatedRoute.params.subscribe((params) => {
      if (params.searchTerm) {
        this.searchTerm = params.searchTerm;
        this.foodService.getAllFoodsBySearchTerm(params.searchTerm).subscribe((serverFoods) => {
          this.foods = serverFoods;
        })
      } else {
        this.foodService.getAll().subscribe((serverFoods) => {
          this.foods = serverFoods;
        })
      }
    })
  }


  deleteFood(food: Food) {
    const confirmed = window.confirm(`Delete Food ${food.name}?`);
    if (!confirmed) return;

    this.foodService.deleteById(food.id).subscribe({
      next: () => {
        this.toastrService.success(`${food.name} Has Been Deleted!`);
        this.foods = this.foods.filter(f => f.id !== food.id);
      },
      error: (err) => {
        console.error('Error deleting food:', err);
      }
    });
  }

}
