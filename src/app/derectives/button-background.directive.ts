import {Directive, ElementRef, HostBinding, HostListener, Input, Renderer2} from '@angular/core';

@Directive({
  selector: '[buttonBackground]'
})
export class ButtonBackgroundDirective {

  @Input() defaultBg: string = 'linear-gradient(90deg, rgb(113, 8, 30) 0%, rgb(215, 72, 92) 100%)';
  @Input() hoverBg: string = 'rgb(225,46,71)';


  constructor(private el: ElementRef,
              private rend: Renderer2) { }


  ngOnInit() {
    this.changeElementBg(this.defaultBg);
    this.rend.setAttribute(this.el.nativeElement, 'placeholder', this.el.nativeElement.getAttribute('placeholder') + '*');

  }

  @HostListener('mouseenter')
  onMouseEnter() {
    this.changeElementBg(this.hoverBg);
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.changeElementBg(this.defaultBg);
  }

  changeElementBg(background: string) {
    this.rend.setStyle(this.el.nativeElement, 'background', background);
  }

}
