import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AccountDetails } from '../model/account.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {

  apiURL : string = "http://localhost:8085";

  constructor(private http: HttpClient) { }

  getAccount(accountId: string, page: number, size: number): Observable<AccountDetails> {
    return this.http.get<AccountDetails>(
      `${this.apiURL}/accounts/${accountId}/pageOperations?page=${page}&size=${size}`
    );
  }

  debit(accountId: string, amount: number, description: string): Observable<any> {
    return this.http.post(`${this.apiURL}/accounts/debit`, null, {
      params: { accountId, amount, description }
    });
  }

  credit(accountId: string, amount: number, description: string): Observable<any> {
    return this.http.post(`${this.apiURL}/accounts/credit`, null, {
      params: { accountId, amount, description }
    });
  }

  transfer(accountSource: string, accountDestination: string, amount: number): Observable<any> {
    return this.http.post(`${this.apiURL}/accounts/transfer`, null, {
      params: { accountSource, accountDestination, amount }
    });
  }
}
