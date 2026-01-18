import {Component, OnInit} from '@angular/core';
import {HeaderComponent} from "../header/header.component";
import {ActivatedRoute, RouterOutlet} from "@angular/router";
import {Product} from "../data-type";
import {ProductService} from "../services/product.service";

@Component({
  selector: 'app-search-page',
  standalone: true,
  imports: [
    HeaderComponent,
    RouterOutlet
  ],
  templateUrl: './search-page.component.html',
  styleUrl: './search-page.component.scss'
})
export class SearchPageComponent implements OnInit{

  searchResults?: Product[]

  constructor(protected productService: ProductService, protected activatedRoute: ActivatedRoute) {

  }

  ngOnInit() {
    let searchString = this.activatedRoute.snapshot.params["query"]
    this.productService.searchProducts(searchString).subscribe(result => {
      this.searchResults = result
    })
  }

}
