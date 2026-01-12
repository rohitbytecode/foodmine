import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'input-container',
  templateUrl: './input-container.component.html',
  styleUrls: ['./input-container.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class InputContainerComponent {

  @Input()
  label!: string;

  @Input()
  bgColor = 'white';

}
