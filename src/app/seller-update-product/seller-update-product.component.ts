import {Component, OnInit} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {ProductService} from "../services/product.service";
import {Product} from "../data-type";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-seller-update-product',
  standalone: true,
    imports: [
        FormsModule,
        ReactiveFormsModule
    ],
  templateUrl: './seller-update-product.component.html',
  styleUrl: './seller-update-product.component.scss'
})
export class SellerUpdateProductComponent implements OnInit{
  protected updateProductMessage? : string = undefined;

  protected productId?: any

  protected productData?: Product = new class implements Product {
    category: string = "";
    color: string = "";
    description: string = "";
    id: string = "";
    image: string = "";
    name: string = "";
    price: number = 0;
  }

  constructor(protected productService: ProductService, router: ActivatedRoute){
    this.productId = router.snapshot.paramMap.get("id") as number | null
  }

  ngOnInit() {
    this.productService.getProduct(this.productId).subscribe(result => {
      if(result) {
        this.productData = result
      }
    })
  }

  submit(data: Product){
    if(this.productData){
      data.id = this.productData.id
      this.productService.updateProduct(data).subscribe(result => {
        if(result){
          this.updateProductMessage = "Product updated"
        } else {
          this.updateProductMessage = "Product NOT updated."
        }
        this.removeMessage()
      })
    }
  }

  removeMessage(){
    setTimeout(() => {
      this.updateProductMessage = undefined
    }, 3000)
  }
}
