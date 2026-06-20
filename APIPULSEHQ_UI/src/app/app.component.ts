import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import{LoaderComponent} from './shared/loader/loader.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  protected readonly title = signal('APIPULSEHQ_UI');
}
