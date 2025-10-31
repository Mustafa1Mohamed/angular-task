import { CommonModule } from '@angular/common';
import { Component,resource } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [
    CommonModule,
    
  ],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products = resource({
    loader:async function (){
      return await  fetch('https://dummyjson.com/products').then(res => res.json())
    }
  })
  constructor() { 
  }
}
