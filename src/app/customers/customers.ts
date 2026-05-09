import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CustomerService } from '../services/customer.service';
import { Customer } from '../model/customer.model';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './customers.html',
  styleUrl: './customers.css'
})
export class CustomersComponent implements OnInit {

  customers!    : Array<Customer>;
  searchFormGroup!: FormGroup;
  errorMessage! : string;

  constructor(
    private customerService : CustomerService,
    private fb              : FormBuilder,
    private router          : Router
  ) {}

  ngOnInit(): void {
    this.searchFormGroup = this.fb.group({ keyword: this.fb.control("") });
    this.customerService.getCustomers().subscribe({
      next  : data  => this.customers = data,
      error : err   => this.errorMessage = err.message
    });
  }

  handleSearchCustomers() {
    let keyword = this.searchFormGroup.value.keyword;
    this.customerService.searchCustomers(keyword).subscribe({
      next  : data  => this.customers = data,
      error : err   => this.errorMessage = err.message
    });
  }

  handleDeleteCustomer(c: Customer) {
    if (confirm("Voulez-vous supprimer ce client ?")) {
      this.customerService.deleteCustomer(c.id).subscribe({
        next  : () => this.customers = this.customers.filter(cust => cust.id !== c.id),
        error : err => console.log(err)
      });
    }
  }

  handleCustomerAccounts(c: Customer) {
    this.router.navigateByUrl("/customer-accounts/" + c.id,
      { state: c });
  }
}
