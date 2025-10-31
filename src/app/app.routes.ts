import { Routes } from '@angular/router';
import { Products } from './components/products/products';
import { Login } from './components/login/login';
import { Register } from './components/register/register';

export const routes: Routes = [
    { path: '', component: Products, title: 'products' },
    { path: 'login', component: Login, title: 'login' },
{path:'register',component:Register,title:'register'}
];
