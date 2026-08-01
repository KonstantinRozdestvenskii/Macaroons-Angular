import {Component} from '@angular/core';
import {AdvantageType} from "./types/advantage.type";
import {ProductType} from "./types/product.type";
import {FormValuesType} from "./types/form-values.type";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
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

  public products: ProductType[] = [
    {
      image: '1.png',
      title: 'Макарун с малиной',
      price: 1.70
    },
    {
      image: '2.png',
      title: 'Макарун с манго',
      price: 1.70
    },
    {
      image: '3.png',
      title: 'Пирог с ванилью',
      price: 1.70
    },
    {
      image: '4.png',
      title: 'Пирог с фисташками',
      price: 1.70
    },
  ];

  isMenuActive: boolean = false;

  public activeMenu(): void {
    this.isMenuActive = !this.isMenuActive;
  }

  public openBurger(menuElement: HTMLElement): void {
    menuElement.classList.add('open');
  }

  public closeBurger(menuElement: HTMLElement): void {
    menuElement.classList.remove('open');
  }

  public formValues: FormValuesType = {
    productTitle: '',
    name: '',
    phone: ''
  }

  public phoneNumber: string = '+375(29) 368 - 98 - 68';
  public instagramLink: string = 'https://www.instagram.com/';

  public isPresentShow: boolean = true;

  public scrollTo(target: HTMLElement): void {
    target.scrollIntoView({ behavior: 'smooth' });
  }

  public addToCard(product: ProductType, target: HTMLElement): void {
    this.scrollTo(target);
    this.formValues.productTitle = product.title.toUpperCase();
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
