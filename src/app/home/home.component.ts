import {Component, OnInit} from '@angular/core';
import {ProductService} from "../services/product.service";
import {Product, ProductCarouselItem} from "../data-type";
import {FontAwesomeModule} from "@fortawesome/angular-fontawesome";
import {faTrash, faCoffee, faEdit} from "@fortawesome/free-solid-svg-icons";
import {RouterLink} from "@angular/router";
import {NgbCarouselModule, NgbSlide} from "@ng-bootstrap/ng-bootstrap";


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    FontAwesomeModule,
    RouterLink,
    NgbCarouselModule,
    NgbSlide
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit{
  productList?: Array<Product> = []

  popularProducts: Array<ProductCarouselItem> = []

  trendyProducts: Array<Product> = []

  productMessage?: string;

  trashIcon = faTrash

  editIcon = faEdit

  constructor(private productService: ProductService) {
  }

  ngOnInit() {
    this.productService.listProducts().subscribe({
      next: (result: any) => {
        this.productList!!.push(...result)
        this.popularProducts.push(...this.productList!!.map(product => {
          return new class implements ProductCarouselItem {
            id: string = product.id!!
            name: string = product.name!!
            image: string = product.image!!
            description: string = product.description!!
          }
        }))
        this.trendyProducts.push(...this.productList!!.slice(0,4))
      }
    })
  }

  deleteProduct(id: string){
    this.productService.deleteProduct(id).subscribe((result) => {
      if(result){
        this.productMessage = "Product is deleted!"
        this.productList = this.productList!!.filter(product => product.id != result.id)
      }
    })

    setTimeout(() => {
      this.productMessage = ""
    }, 3000)
  }

}
