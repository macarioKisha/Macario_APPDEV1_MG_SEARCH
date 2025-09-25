import { Routes } from '@angular/router';
import { SearchBarComponent } from './search-bar/search-bar';
import { SearchResults } from './search-results/search-results';

export const routes: Routes = [
    { path: '', component: SearchBarComponent },
    { path: 'results', component: SearchResults }
];
