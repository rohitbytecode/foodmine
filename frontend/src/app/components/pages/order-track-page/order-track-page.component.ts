import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';
import { Order } from 'src/app/shared/models/Order';
import { CommonModule, DatePipe } from '@angular/common';
import { TitleComponent } from 'src/app/components/partials/title/title.component';
import { OrderItemsListComponent } from 'src/app/components/partials/order-items-list/order-items-list.component';
import { MapComponent } from 'src/app/components/partials/map/map.component';

@Component({
  selector: 'app-order-track-page',
  templateUrl: './order-track-page.component.html',
  styleUrls: ['./order-track-page.component.css'],
  standalone: true,
  imports: [CommonModule, DatePipe, TitleComponent, OrderItemsListComponent, MapComponent]
})
export class OrderTrackPageComponent {

  order!: Order

  constructor(activatedRoute: ActivatedRoute, orderService: OrderService) { 
    const params = activatedRoute.snapshot.params;
    if(!params.orderId) return;

    orderService.trackOrderById(params.orderId).subscribe({
      next: (order) => {
        this.order = order;
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

}
