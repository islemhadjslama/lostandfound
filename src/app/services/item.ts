import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { Item } from '../models/item';
@Injectable({
  providedIn: 'root'
})
export class ItemService {

  private apiUrl = 'http://localhost:3000/items';

  constructor(private http: HttpClient) {}

  // Get all items
  getAll(): Observable<Item[]> {
    return this.http.get<Item[]>(this.apiUrl);
  }

  // Get items by user
  getByUser(userId: number): Observable<Item[]> {
    return this.http.get<Item[]>(`${this.apiUrl}?userId=${userId}`);
  }

  // Get single item by ID ✅
  getById(id: number): Observable<Item> {
    return this.http.get<Item>(`${this.apiUrl}/${id}`);
  }

// Add new item
add(item: Item): Observable<Item> {
  return this.getAll().pipe(
    switchMap(items => {
      const maxId = items.reduce((max, i) => Math.max(max, i.id!), 0);
      item.id = maxId + 1;
      return this.http.post<Item>(this.apiUrl, item);
    })
  );
}

  // Update existing item
  update(item: Item): Observable<Item> {
    return this.http.put<Item>(`${this.apiUrl}/${item.id}`, item);
  }

  // Delete item
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
