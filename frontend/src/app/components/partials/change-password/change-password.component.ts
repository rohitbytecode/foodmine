import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserService } from 'src/app/services/user.service';
import { PasswordsMatchValidator } from 'src/app/shared/validators/password_match_validator';
import { TitleComponent } from 'src/app/components/partials/title/title.component';
import { TextInputComponent } from 'src/app/components/partials/text-input/text-input.component';
import { DefaultButtonComponent } from 'src/app/components/partials/default-button/default-button.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css'],
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule, TitleComponent, TextInputComponent, DefaultButtonComponent]
})
export class ChangePasswordComponent implements OnInit{

  changePasswordForm = new FormGroup({
    currentPassword: new FormControl("", [Validators.required]),
    newPassword: new FormControl('', [Validators.required, Validators.minLength(5)]),
    confirmPassword: new FormControl('', [Validators.required])
  }, {
    validators: [PasswordsMatchValidator('newPassword', 'confirmPassword')]
  })

  isSubmitted: boolean = false;
  // returnUrl = '';  // if needed in future

  constructor(private userService: UserService, private activatedRoute: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    // this.returnUrl = this.activatedRoute.snapshot.queryParams.returnUrl;
  }

  changePassword() {
    this.isSubmitted = true;
    if (this.changePasswordForm.invalid) {
      return;
    }

    const currentPassword = this.changePasswordForm.value.currentPassword as string;
    const newPassword = this.changePasswordForm.value.newPassword as string;

    this.userService.changePassword(currentPassword, newPassword).subscribe(
      () => {
        this.changePasswordForm.reset();
        this.isSubmitted = false;
        // this.router.navigateByUrl(this.returnUrl);
      },
      (err) => {
        console.log(err);
      }

    );
  }
}
