import {Component, OnInit} from '@angular/core';
import {RouterLink, Router} from "@angular/router";
import {TitleCasePipe} from "@angular/common";
import {ProductService} from "../services/product.service";
import {Product} from "../data-type";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterLink,
    TitleCasePipe
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit{

  menuType: string = "default"

  sellerName: string = ""

  searchResult?: Product[]

  constructor(private router: Router, protected productService: ProductService) {

  }

  ngOnInit() {
    console.log(localStorage.getItem("seller"))
    this.router.events.subscribe((val: any) =>{
      if(val.url){
        console.warn(val.url)
        if(localStorage.getItem("seller") && val.url.includes("seller")){
          let sellerStore = localStorage.getItem("seller");
          let sellerData = sellerStore && JSON.parse(sellerStore!!);
          this.sellerName = sellerData.name;
          this.menuType = "seller"
        } else {
          console.warn("outside the seller area")
          this.menuType = "default"
        }
      }

    })
  }

  searchProduct(e: KeyboardEvent){
    if(e){
      const element = e.target as HTMLInputElement
      this.productService.searchProducts(element.value).subscribe(result => {
        if(result.length > 0){
          this.searchResult = result
        }
      })
    }
  }

  hideSearch(){
    this.searchResult = undefined
  }

  logout(){
    localStorage.removeItem("seller")
    this.router.navigate(["/"])
  }

  protected readonly localStorage = localStorage;

  submitSearch(searchInput: any) {
    this.router.navigate(["search", searchInput])
  }
}
