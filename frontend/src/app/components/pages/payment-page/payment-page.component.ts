import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';
import { Order } from 'src/app/shared/models/Order';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { TitleComponent } from 'src/app/components/partials/title/title.component';
import { OrderItemsListComponent } from 'src/app/components/partials/order-items-list/order-items-list.component';
import { MapComponent } from 'src/app/components/partials/map/map.component';
import { PaypalButtonComponent } from 'src/app/components/partials/paypal-button/paypal-button.component';

@Component({
  selector: 'app-payment-page',
  templateUrl: './payment-page.component.html',
  styleUrls: ['./payment-page.component.css'],
  standalone: true,
  imports: [CommonModule, CurrencyPipe, TitleComponent, OrderItemsListComponent, MapComponent, PaypalButtonComponent]
})
export class PaymentPageComponent {

  order: Order = new Order();

  constructor(orderSerice: OrderService, router: Router) { 
    orderSerice.getNewOrderForCurrentUser().subscribe({
      next: (order) => {
        this.order = order;
      },
      error: (err) => {
        console.log(err);
        router.navigateByUrl('/checkout');
      }
    })
  }

}
