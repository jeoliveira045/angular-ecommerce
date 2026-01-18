import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Router} from "@angular/router";
import {Product} from "../data-type";

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(protected httpClient: HttpClient, private router: Router) { }

  private URL_API: string = "http://localhost:3000"

  addProduct(data: Product){
    return this.httpClient.post<Product>(`${this.URL_API}/products`, data)
  }

  listProducts(){
    return this.httpClient.get<Product>(`${this.URL_API}/products`)
  }

  deleteProduct(id: string){
    return this.httpClient.delete<Product>(`${this.URL_API}/products/${id}`)
  }

  getProduct(id: string){
    return this.httpClient.get<Product>(`${this.URL_API}/products/${id}`)
  }

  updateProduct(data: Product){
    console.warn(data.id)
    return this.httpClient.put<Product>(`${this.URL_API}/products/${data.id}`, data)
  }

  searchProducts(query: string){
    return this.httpClient.get<Array<Product>>(`${this.URL_API}/products?q=${query}`)
  }

}
