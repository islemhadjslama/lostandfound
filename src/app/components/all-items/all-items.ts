import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Item } from '../../models/item';
import { ItemService } from '../../services/item';
import { ItemCardComponent } from '../item-card/item-card';
@Component({
  selector: 'app-all-items',
  standalone: true,
  imports: [CommonModule, ItemCardComponent],
  templateUrl: './all-items.html'
})
export class AllItemsComponent implements OnInit {

  items: Item[] = [];

  constructor(private itemService: ItemService) {}

  ngOnInit(): void {
    this.itemService.getAll().subscribe(items => {
      this.items = items;
    });
  }
}
