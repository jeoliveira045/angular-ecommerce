import {EventEmitter, Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";
import {HttpClient, HttpParams, HttpResponse} from "@angular/common/http";
import {Login, SignUp} from "../data-type";
import {Router} from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class SellerService {

  isSellerLogged = new BehaviorSubject<boolean>(false)

  isLoginError = new EventEmitter<boolean>(false)

  constructor(protected httpClient: HttpClient, private router: Router) { }

  private URL_API: string = "http://localhost:3000"

  userSignUp(data: SignUp){
    this.httpClient.post(`${this.URL_API}/seller`,data,{observe: "response"}).subscribe(res => {
      if(res){
        this.isSellerLogged.next(true)
        localStorage.setItem("seller",JSON.stringify(res.body))
        this.router.navigate(["seller-home"])
      }
    })
  }

  reloadSeller(){
    if(localStorage.getItem("seller")){
      this.isSellerLogged.next(true)
      this.router.navigate(["seller-home"])
    }
  }

  userLogin(data: Login){
    this.httpClient.get(`${this.URL_API}/seller?email=${data.email}&password=${data.password}`, {observe: "response"}).subscribe((result) => {
      if((result.body as Array<SignUp>).length === 1){
        this.isSellerLogged.next(true)
        localStorage.setItem("seller",JSON.stringify((result.body as Array<SignUp>)[0]))
        this.router.navigate(["seller-home"])
      } else {
        console.warn("login failed")
        this.isLoginError.emit(true)
      }
    })
  }
}
