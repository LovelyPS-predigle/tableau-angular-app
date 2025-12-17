import { Component, signal } from '@angular/core';
import { Router} from '@angular/router';
import { Tableau } from "./tableau/tableau";

@Component({
  selector: 'app-root',
  imports: [Tableau],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tableau-angular-app');
  constructor(private router: Router) {}
  onStormSelected(stormName: any) {
    console.log('Navigating to details:', stormName);
    this.router.navigate(['/details', stormName]);
  }
  onFilterUpdated(values: string[]) {
  console.log('Latest filter value in Angular:', values);
}
}
