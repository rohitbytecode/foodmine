import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService } from 'src/app/services/user.service';
import { IUserRegister } from 'src/app/shared/interfaces/IUserRegister';
import { PasswordsMatchValidator } from 'src/app/shared/validators/password_match_validator';
import { TitleComponent } from 'src/app/components/partials/title/title.component';
import { TextInputComponent } from 'src/app/components/partials/text-input/text-input.component';
import { DefaultButtonComponent } from 'src/app/components/partials/default-button/default-button.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register-page',
  templateUrl: './register-page.component.html',
  styleUrls: ['./register-page.component.css'],
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule, TitleComponent, TextInputComponent, DefaultButtonComponent]
})
export class RegisterPageComponent implements OnInit {

  isSubmitted: boolean = false;
  returnUrl = '';

  registerForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(5)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(5)]),
    confirmPassword: new FormControl('', [Validators.required]),
    address: new FormControl('', [Validators.required, Validators.minLength(5)])
  }, {
    validators: [PasswordsMatchValidator('password', 'confirmPassword')]
  })

  constructor(private userService: UserService, private activatedRoute: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.returnUrl = this.activatedRoute.snapshot.queryParams.returnUrl;
  }

  submit() {
    this.isSubmitted = true;
    if (this.registerForm.invalid) return;

    const fv = this.registerForm.value;
    const user: IUserRegister = {
      name: fv.name!,
      email: fv.email!,
      password: fv.password!,
      confirmPassword: fv.confirmPassword!,
      address: fv.address!,
    };

    this.userService.register(user).subscribe(() => {
      this.router.navigateByUrl(this.returnUrl);
    })
  }

}
