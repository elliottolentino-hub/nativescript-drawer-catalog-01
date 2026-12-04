import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';

@Component({
  selector: 'ns-app',
  templateUrl: './app.component.html',
})
export class AppComponent {
  constructor(private routerExtensions: RouterExtensions) {}

  irACatalogo(): void {
    this.routerExtensions.navigate(['/catalog'], { clearHistory: true });
  }
}
