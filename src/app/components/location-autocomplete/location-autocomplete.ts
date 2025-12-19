import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subject, switchMap } from 'rxjs';

@Component({
  selector: 'app-location-autocomplete',
  imports: [CommonModule, FormsModule ,HttpClientModule],
  templateUrl: './location-autocomplete.html',
  styleUrl: './location-autocomplete.css',
})
export class LocationAutocomplete {

  @Output() locationSelected = new EventEmitter<string>();
  suggestions: any[] = [];
  private searchTerms = new Subject<string>();

  constructor(private http: HttpClient) {
    this.searchTerms.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term => this.searchLocations(term))
    ).subscribe(results => this.suggestions = results);
  }

  search(term: string): void {
    this.searchTerms.next(term);
  }

  searchLocations(term: string) {
    if (!term.trim()) return [];
    const url = `https://nominatim.openstreetmap.org/search?q=${term}&format=json&addressdetails=1&limit=5`;
    return this.http.get<any[]>(url);
  }

  selectLocation(suggestion: any) {
    this.locationSelected.emit(suggestion.display_name);
    this.suggestions = [];
  }
}


