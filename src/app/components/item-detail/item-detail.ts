import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Item } from '../../models/item'; 
import { ItemService } from '../../services/item';
@Component({
  selector: 'app-item-view',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './item-detail.html'
})
export class ItemViewComponent implements OnInit {

  item!: Item;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.itemService.getById(id).subscribe(item => {
      this.item = item;
    });
  }

  goBack(): void {
    this.router.navigate(['/items']);
  }
}
