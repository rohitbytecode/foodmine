import { Component } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { Cart } from 'src/app/shared/models/Cart';
import { CartItem } from 'src/app/shared/models/CartItem';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TitleComponent } from 'src/app/components/partials/title/title.component';
import { NotFoundComponent } from 'src/app/components/partials/not-found/not-found.component';

@Component({
  selector: 'app-cart-page',
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.css'],
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink, TitleComponent, NotFoundComponent]
})
export class CartPageComponent {

  cart!: Cart;

  constructor(private cartService: CartService)
  {
    this.cartService.getCartObservable().subscribe((cart) => {
      this.cart = cart;
    })
  }

  removeFromCart(cartItem: CartItem) {
    this.cartService.removeFromCart(cartItem.food.id);
  }

  changeQuantity(cartItem: CartItem, quantityInString: string) {
    const quantity = parseInt(quantityInString);
    if(quantity > 0) {
      this.cartService.changeQuantity(cartItem.food.id, quantity);
    }
  }

}
