import {Component, OnInit} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {SellerService} from "../services/seller.service";
import {Login, SignUp} from "../data-type";
import {Router} from "@angular/router";

@Component({
  selector: 'app-seller-auth',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './seller-auth.component.html',
  styleUrl: './seller-auth.component.scss'
})
export class SellerAuthComponent implements OnInit{

  showLogin = false

  authError: string = ""

  constructor(protected sellerService: SellerService, private router: Router) {
  }

  ngOnInit() {
    this.sellerService.reloadSeller()
  }

  signUp(data: SignUp):void {
    console.warn(data)
    this.sellerService.userSignUp(data)
  }

  login(data: Login){
    this.sellerService.userLogin(data)
    this.sellerService.isLoginError.subscribe({
      next: (isError: boolean) => {
        if(isError){
          this.authError = "Email or password is not correct!"
        }
      }
    })
  }

  openLogin(){
    this.showLogin = true
  }

  openSignUp(){
    this.showLogin = false
  }
}
