import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  isAuthenticated : boolean  = false;
  roles           : any;
  username        : any;
  accessToken!    : string;

  constructor(private http: HttpClient, private router: Router) {}

  // ===== Login =====
  login(username: string, password: string) {
    let options = {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    };
    let params = new HttpParams()
      .set('username', username)
      .set('password', password);

    return this.http.post(
      'http://localhost:8085/auth/login',
      params.toString(),
      options
    );
  }

  // ===== Load Profile =====
  loadProfile(data: any) {
    this.isAuthenticated = true;
    this.accessToken = data['access-token'];
    let decodedJwt: any = jwtDecode(this.accessToken);
    this.username = decodedJwt.sub;
    this.roles    = decodedJwt.scope;
    // Sauvegarder dans localStorage
    localStorage.setItem('access-token', this.accessToken);
  }

  // ===== Logout =====
  logout() {
    this.isAuthenticated = false;
    this.accessToken     = '';
    this.roles           = null;
    this.username        = null;
    localStorage.removeItem('access-token');
    this.router.navigateByUrl('/login');
  }

  // ===== Load Token from localStorage =====
  loadTokenFromLocalStorage() {
    let token = localStorage.getItem('access-token');
    if (token) {
      this.loadProfile({ 'access-token': token });
      this.router.navigateByUrl('/customers');
    }
  }
}