import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css'],
  imports: [RouterModule, CommonModule]
})
export class NotFoundComponent {

  @Input()
  visible = false;  // Or can use *ngIf

  @Input()
  notFoundMessage = "Nothing Found!";

  @Input()
  resetLinkText = "Reset";

  @Input()
  resetLinkRoute = "/";

}
