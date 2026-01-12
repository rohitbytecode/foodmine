import { Component } from '@angular/core';
import { LoadingService } from 'src/app/services/loading.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class LoadingComponent {

  isLoading!: boolean;

  constructor(loadingService: LoadingService) { 
    loadingService.isLoading.subscribe((isLoading) => {
      this.isLoading = isLoading;
    })

  }

}
