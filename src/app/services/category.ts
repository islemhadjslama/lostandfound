import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Category } from '../models/category';
@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private apiUrl = 'http://localhost:3000/categories';

  constructor(private http: HttpClient) {}

  // Get all categories
  getAll(): Observable<Category[]> {
    return this.http.get<Category[]>(this.apiUrl);
  }

  // Add new category (used when user selects "Other")
  add(category: Category): Observable<Category> {
    return this.http.post<Category>(this.apiUrl, category);
  }
}
