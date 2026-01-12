import { Component, Input } from '@angular/core';
import { Order } from 'src/app/shared/models/Order';
import { RouterModule } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'order-items-list',
  templateUrl: './order-items-list.component.html',
  styleUrls: ['./order-items-list.component.css'],
  imports: [RouterModule, CommonModule, CurrencyPipe]
})
export class OrderItemsListComponent {

  @Input()
  order!: Order;

}
