import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
 constructor (private http:HttpClient) {}
 getProducts() {
  return this.http.get('https://69d7d9a39c5ebb0918c88048.mockapi.io/api/protiens');
}
}