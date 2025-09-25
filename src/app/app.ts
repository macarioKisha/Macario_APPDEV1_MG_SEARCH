import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchBarComponent } from './search-bar/search-bar';
import { SearchResults } from './search-results/search-results';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SearchBarComponent, SearchResults],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  searchTerm: string = '';
  protected readonly title = signal('APPDEV1_MG_SEARCH');
}
