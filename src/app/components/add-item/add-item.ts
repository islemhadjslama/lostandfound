import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Item } from '../../models/item';
import { Category } from '../../models/category';
import { ItemService } from '../../services/item';
import { CategoryService } from '../../services/category';
import { AuthService } from '../../services/auth';
import { LocationAutocomplete } from '../location-autocomplete/location-autocomplete';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [CommonModule, FormsModule, LocationAutocomplete],
  templateUrl: './add-item.html'
})
export class AddItemComponent implements OnInit {

  item: Item = {
    title: '',
    description: '',
    image: '',
    categoryId: 0,
    categoryName: '',
    location: '',
    contactNumber: '',
    type: 'lost',
    userId: 0,
    userName: '',
    createdAt: ''
  };

  categories: Category[] = [];
  newCategory = '';
  showNewCategory = false;
  isEdit = false;

  constructor(
    private itemService: ItemService,
    private categoryService: CategoryService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Load categories
    this.categoryService.getAll().subscribe(c => this.categories = c);

    // Set logged-in user data
    this.item.userId = this.auth.user.id ?? 0;
    this.item.userName = this.auth.user.name;
    this.item.createdAt = new Date().toISOString();

    // Check if editing
    const navState = history.state;
    if (navState && navState.item) {
      this.item = { ...navState.item };
      this.isEdit = true;
    }

    if (this.item.categoryId === 0) {
      this.showNewCategory = true;
    }
  }

  onCategoryChange(event: any): void {
    this.showNewCategory = Number(event.target.value) === 0;
  }

  onImage(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.item.image = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  onLocationSelected(location: string): void {
    this.item.location = location;
  }

  save(): void {
    if (this.showNewCategory && this.newCategory.trim()) {
      this.categoryService.add({ name: this.newCategory }).subscribe(cat => {
        this.item.categoryId = cat.id!;
        this.item.categoryName = cat.name;
        this.saveItem();
      });
    } else {
      const cat = this.categories.find(c => c.id == this.item.categoryId);
      this.item.categoryName = cat ? cat.name : '';
      this.saveItem();
    }
  }

  private saveItem(): void {
    if (this.isEdit) {
      this.itemService.update(this.item).subscribe(() => {
        this.router.navigate(['/my-items']);
      });
    } else {
      this.itemService.add(this.item).subscribe(() => {
        this.router.navigate(['/my-items']);
      });
    }
  }
}
