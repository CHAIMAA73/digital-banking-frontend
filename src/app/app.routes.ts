import { Routes } from '@angular/router';
import { CustomersComponent } from './customers/customers';
import { AccountsComponent } from './accounts/accounts';
import { NewCustomerComponent } from './new-customer/new-customer';
import { CustomerAccounts } from './customer-accounts/customer-accounts';
import { LoginComponent } from './login/login';
import { NotAuthorized } from './not-authorized/not-authorized'; // ← not-authorized.ts
import { authenticationGuard } from './guards/authentication-guard';
import { authorizationGuard } from './guards/authorization-guard';

export const routes: Routes = [
    { path: "", redirectTo: "/login", pathMatch: "full" },
    { path: "login", component: LoginComponent },
    { path: "not-authorized", component: NotAuthorized },
    {
      path: "customers",
      component: CustomersComponent,
      canActivate: [authenticationGuard, authorizationGuard],
      data: { roles: ['USER', 'ADMIN'] }
    },
    {
      path: "accounts",
      component: AccountsComponent,
      canActivate: [authenticationGuard]
    },
    {
      path: "new-customer",
      component: NewCustomerComponent,
      canActivate: [authenticationGuard, authorizationGuard],
      data: { roles: ['ADMIN'] }
    },
    {
      path: "customer-accounts/:id",
      component: CustomerAccounts,
      canActivate: [authenticationGuard]
    }
];