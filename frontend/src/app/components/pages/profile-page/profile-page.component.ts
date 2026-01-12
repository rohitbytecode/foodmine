import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserService } from 'src/app/services/user.service';
import { CommonModule } from '@angular/common';
import { TitleComponent } from 'src/app/components/partials/title/title.component';
import { TextInputComponent } from 'src/app/components/partials/text-input/text-input.component';
import { DefaultButtonComponent } from 'src/app/components/partials/default-button/default-button.component';
import { ChangePasswordComponent } from 'src/app/components/partials/change-password/change-password.component';

@Component({
  selector: 'app-profile-page',
  templateUrl: './profile-page.component.html',
  styleUrls: ['./profile-page.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TitleComponent, TextInputComponent, DefaultButtonComponent, ChangePasswordComponent]
})
export class ProfilePageComponent implements OnInit {

  profileForm: FormGroup;
  isSubmitted: boolean = false;
  // returnUrl = ''; // I think its not needed here

  constructor(private userService: UserService, private activatedRoute: ActivatedRoute, private router: Router) {
    let { name, address } = userService.currentUser;
    this.profileForm = new FormGroup({
      name: new FormControl(name, [Validators.required]),
      address: new FormControl(address, [Validators.required])
    })
  }

  ngOnInit(): void {
    // this.returnUrl = this.activatedRoute.snapshot.queryParams.returnUrl;  //why
  }

  updateProfile() {
    this.isSubmitted = true;
    if (this.profileForm.invalid) {
      // this.toastrService.warning('Please fill the inputs', 'Invalid Inputs');
      return;
    }

    const name = this.profileForm.value.name as string;
    const address = this.profileForm.value.address as string;

    this.userService.updateProfile({
      name,
      address
    }).subscribe((newUser) => {
      // console.log(newUser);
      // this.router.navigateByUrl(this.returnUrl);
    })
  }

}
