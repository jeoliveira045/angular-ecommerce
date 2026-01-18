import {Component, OnInit} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {ProductService} from "../services/product.service";
import {Product} from "../data-type";

@Component({
  selector: 'app-seller-add-product',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './seller-add-product.component.html',
  styleUrl: './seller-add-product.component.scss'
})
export class SellerAddProductComponent implements OnInit {

  protected addProductMessage? : string = undefined;

  constructor(protected productService: ProductService){

  }

  ngOnInit() {

  }

  submit(data: Product){
    this.productService.addProduct(data).subscribe(result => {
      if(result){
        this.addProductMessage = "Product added"
      } else {
        this.addProductMessage = "Product NOT added."
      }
      this.removeMessage()
    })
  }

  removeMessage(){
    setTimeout(() => {
      this.addProductMessage = undefined
    }, 300)
  }




}
