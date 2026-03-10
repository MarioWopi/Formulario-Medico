import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { MedicalForm } from './medical-form/medical-form';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'medical-form', component: MedicalForm }
];
