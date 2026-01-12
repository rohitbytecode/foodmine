import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-title',
  templateUrl: './title.component.html',
  styleUrls: ['./title.component.css'],
  imports: [CommonModule]
})
export class TitleComponent {

  @Input()
  title!: string;

  @Input()
  margin? = '1rem 0 1rem 0.2rem'

  @Input()
  fontSize? = '1.7rem'

}
