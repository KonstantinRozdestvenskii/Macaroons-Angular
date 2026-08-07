import {Component, OnInit} from '@angular/core';
import {AdvantageType} from "./types/advantage.type";
import {ProductType} from "./types/product.type";
import {FormValuesType} from "./types/form-values.type";
import {ProductService} from "./services/product.service";
import {CartService} from "./services/cart.service";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Macaroons-Angular';

  public advantages: AdvantageType[] = [
    {
      title: 'Лучшие продукты',
      description: 'Мы честно готовим макаруны только из натуральных и качественных продуктов. Мы не используем консерванты, ароматизаторы и красители.'
    },
    {
      title: 'Много вкусов',
      description: 'Наша задача – предоставить вам широкое разнообразие вкусов. Вы удивитесь, но у нас более 70 вкусов пироженок.'
    },
    {
      title: 'Бисквитное тесто',
      description: 'Все пирожные готовятся на бисквитном тесте с качественным сливочным маслом 82,5%. В составе нет маргарина и дрожжей!'
    },
    {
      title: 'Честный продукт',
      description: 'Вкус, качество и безопасность наших пирогов подтверждена декларацией о соответствии, которую мы получили 22.06.2016 г.'
    },
  ];

  public products: ProductType[] = [];

  public isMenuActive: boolean = false;

  public formValues: FormValuesType = {
    productTitle: '',
    name: '',
    phone: ''
  }

  public phoneNumber: string = '375293689868';
  public instagramLink: string = 'https://www.instagram.com/';

  public isPresentShow: boolean = true;
  public isCartCountShow: boolean = false;

  constructor(private productService: ProductService, public cartService: CartService) {
  }

  ngOnInit() {

    this.products = this.productService.getProducts();
    this.showCardCount();

  }

  public activeMenu(): void {
    this.isMenuActive = !this.isMenuActive;
  }

  public showCardCount(): void {
    if (this.cartService.count > 0) {
      this.isCartCountShow = true;
    }
  }

  public scrollTo(target: HTMLElement): void {
    target.scrollIntoView({ behavior: 'smooth' });
  }

  public addToCard(product: ProductType, target: HTMLElement): void {
    this.scrollTo(target);
    this.showCardCount();
    this.formValues.productTitle = product.title.toUpperCase();
    alert(product.title + 'добавлен в корзину!')
  }

  public createOrder(): void {
    if (!this.formValues.productTitle) {
      alert('Заполните название макарона');
      return;
    }
    if (!this.formValues.name) {
      alert('Заполните имя');
      return;
    }
    if (!this.formValues.phone) {
      alert('Заполните телефон');
      return;
    }

    console.log(this.formValues);

    //ajax
    alert('Спасибо за заказ');

    this.formValues = {
      productTitle: '',
      name: '',
      phone: ''
    }
  }
}
