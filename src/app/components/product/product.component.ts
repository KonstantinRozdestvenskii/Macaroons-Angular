import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {ProductType} from "../../types/product.type";
import {CartService} from "../../services/cart.service";

@Component({
  selector: 'product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

  @Input() product: ProductType;

  @Output() addToCardEvent: EventEmitter<ProductType> = new EventEmitter<ProductType>();


  constructor(private cartService: CartService) {
    this.product = {
      image: '',
      title: '',
      price: 0
    }
  }

  ngOnInit(): void {
  }

  addProductToCard(): void {
    this.cartService.count++;
    this.cartService.total += this.product.price;
    this.addToCardEvent.emit(this.product);
  }

}
