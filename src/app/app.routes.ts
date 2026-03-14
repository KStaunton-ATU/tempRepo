import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Details } from './details/details';

export const routes: Routes = [
    {path:'', component: Home},
    {path:'about', component: About},
    {path:'movie/:id', component: Details}//put the movie id in the URL 
];
