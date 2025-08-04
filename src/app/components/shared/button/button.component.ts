import { Component, input } from '@angular/core';

@Component({
  selector: '[button]',
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
})
export class ButtonComponent {
  title = input.required<string>();
}
