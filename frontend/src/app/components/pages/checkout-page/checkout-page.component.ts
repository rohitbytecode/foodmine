import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from 'src/app/services/cart.service';
import { OrderService } from 'src/app/services/order.service';
import { UserService } from 'src/app/services/user.service';
import { Order } from 'src/app/shared/models/Order';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { TitleComponent } from 'src/app/components/partials/title/title.component';
import { TextInputComponent } from 'src/app/components/partials/text-input/text-input.component';
import { OrderItemsListComponent } from 'src/app/components/partials/order-items-list/order-items-list.component';
import { MapComponent } from 'src/app/components/partials/map/map.component';
import { DefaultButtonComponent } from 'src/app/components/partials/default-button/default-button.component';

@Component({
  selector: 'app-checkout-page',
  templateUrl: './checkout-page.component.html',
  styleUrls: ['./checkout-page.component.css'],
  standalone: true,
  imports: [CommonModule, CurrencyPipe, ReactiveFormsModule, TitleComponent, TextInputComponent, OrderItemsListComponent, MapComponent, DefaultButtonComponent]
})
export class CheckoutPageComponent {

  order: Order = new Order();

  checkoutForm: FormGroup;
  
  constructor(cartService: CartService, userService: UserService, private toastrService: ToastrService, private orderService: OrderService, private router: Router) { 
    const cart = cartService.getCart();
    this.order.items = cart.items;
    this.order.totalPrice = cart.totalPrice;

    let { name, address } = userService.currentUser;
    this.checkoutForm = new FormGroup({
      name: new FormControl(name, [Validators.required]),
      address: new FormControl(address, [Validators.required])
    })
  }

  createOrder() {
    if(this.checkoutForm.invalid) {
      this.toastrService.warning('Please fill the inputs', 'Invalid Inputs');
      return;
    }

    if(!this.order.addressLatLng) {
      this.toastrService.warning('Please select your address from the map', 'Invalid Address');
      return;
    }

    this.order.name = this.checkoutForm.controls.name.value;
    this.order.address = this.checkoutForm.controls.address.value;

    this.orderService.create(this.order).subscribe({
      next: () => {
        this.router.navigateByUrl('/payment');
      },
      error: (errorResponse) => {
        this.toastrService.error(errorResponse.error, 'Order Creation Failed');
      }
    })
  }
}
