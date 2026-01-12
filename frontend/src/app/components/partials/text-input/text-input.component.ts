import { Component, Input } from '@angular/core';
import { AbstractControl, FormControl, ReactiveFormsModule } from '@angular/forms';
import { InputContainerComponent } from '../input-container/input-container.component';
import { InputValidationComponent } from '../input-validation/input-validation.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'text-input',
  templateUrl: './text-input.component.html',
  styleUrls: ['./text-input.component.css'],
  imports: [ReactiveFormsModule, CommonModule, InputContainerComponent, InputValidationComponent]
})
export class TextInputComponent {

  @Input()
  control!: AbstractControl;

  @Input()
  showErrorsWhen: boolean = true;

  @Input()
  label!: string;

  @Input()
  type: 'text' | 'password' | 'email' | 'number' = 'text';

  get formControl() {
    return this.control as FormControl;
  }
}
