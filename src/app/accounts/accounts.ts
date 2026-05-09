import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AccountService } from '../services/account.service';
import { catchError, Observable, throwError } from 'rxjs';
import { AccountDetails } from '../model/account.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './accounts.html',
  styleUrl: './accounts.css'
})
export class AccountsComponent implements OnInit {

  accountFormGroup!   : FormGroup;
  currentPage         : number = 0;
  pageSize            : number = 5;
  accountObservable!  : Observable<AccountDetails>;  // ← comme le prof
  operationFormGroup! : FormGroup;
  errorMessage!       : string;

  constructor(
    private fb             : FormBuilder,
    private accountService : AccountService
  ) {}

  ngOnInit(): void {
    this.accountFormGroup = this.fb.group({
      accountId : this.fb.control('')
    });

    this.operationFormGroup = this.fb.group({
      operationType      : this.fb.control(null),
      amount             : this.fb.control(0),
      description        : this.fb.control(null),
      accountDestination : this.fb.control(null)
    });
  }

  // ===== SEARCH =====
  handleSearchAccount() {
    let accountId : string = this.accountFormGroup.value.accountId;
    this.accountObservable = this.accountService
      .getAccount(accountId, this.currentPage, this.pageSize)
      .pipe(
        catchError(err => {
          this.errorMessage = err.message;
          return throwError(err);
        })
      );
  }

  // ===== PAGINATION =====
  gotoPage(page: number) {
    this.currentPage = page;
    this.handleSearchAccount();
  }

  // ===== OPERATIONS =====
  handleAccountOperation() {
    let accountId          : string = this.accountFormGroup.value.accountId;
    let operationType                = this.operationFormGroup.value.operationType;
    let amount             : number = this.operationFormGroup.value.amount;
    let description        : string = this.operationFormGroup.value.description;
    let accountDestination : string = this.operationFormGroup.value.accountDestination;

    if (operationType == 'DEBIT') {
      this.accountService.debit(accountId, amount, description).subscribe({
        next: (data) => {
          alert("Success Debit");
          this.operationFormGroup.reset();
          this.handleSearchAccount();
        },
        error: (err) => { console.log(err); }
      });

    } else if (operationType == 'CREDIT') {
      this.accountService.credit(accountId, amount, description).subscribe({
        next: (data) => {
          alert("Success Credit");
          this.operationFormGroup.reset();
          this.handleSearchAccount();
        },
        error: (err) => { console.log(err); }
      });

    } else if (operationType == 'TRANSFER') {
      this.accountService.transfer(accountId, accountDestination, amount).subscribe({
        next: (data) => {
          alert("Success Transfer");
          this.operationFormGroup.reset();
          this.handleSearchAccount();
        },
        error: (err) => { console.log(err); }
      });
    }
  }
}
