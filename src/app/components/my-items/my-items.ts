import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Item } from '../../models/item';
import { ItemService } from '../../services/item';
import { AuthService } from '../../services/auth';
import { ItemCardComponent } from '../item-card/item-card';

@Component({
  selector: 'app-my-items',
  standalone: true,
  imports: [CommonModule, ItemCardComponent],
  templateUrl: './my-items.html'
})
export class MyItemsComponent implements OnInit {

  items: Item[] = [];

  constructor(
    private itemService: ItemService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const userId = this.auth.user.id;
    if (userId === undefined) return;
    
    this.itemService
      .getByUser(userId)
      .subscribe(items => {
        this.items = items;
      });
  }

  edit(item: Item): void {
  this.router.navigate(['/add-item'], { state: { item } });
}

delete(id: number): void {
  if (!confirm('Are you sure you want to delete this item?')) return;

  this.itemService.delete(id).subscribe(() => {
    this.items = this.items.filter(i => i.id !== id);
  });
}

}
