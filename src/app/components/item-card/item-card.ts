import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Item } from '../../models/item';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule , RouterModule],
  templateUrl: './item-card.html'
})
export class ItemCardComponent {

  @Input() item!: Item;
  @Input() isOwner = false;

  @Output() editItem = new EventEmitter<Item>();
  @Output() deleteItem = new EventEmitter<number>();

  onEdit(): void {
    this.editItem.emit(this.item);
  }

  onDelete(): void {
    this.deleteItem.emit(this.item.id!);
  }
}
