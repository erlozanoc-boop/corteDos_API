import { Component, OnInit } from '@angular/core';
import { CharacterService } from '../../../core/services/character.service';
import { Characters } from '../../../core/models/Characters';
import { finalize } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-character-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './character-list.html',
  styleUrls: ['./character-list.css'],
})
export class CharacterList implements OnInit {

  public charactersData: Characters | undefined;
  public isLoading = false;
  public errorMessage = '';
  public searchName = '';
  public statusFilter = '';

  constructor(private characterService: CharacterService) { }

  ngOnInit(): void {
    this.loadCharacters();
  }

  loadCharacters(page = 1): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.characterService
      .getCharacters(page, this.searchName.trim() || undefined, this.statusFilter || undefined)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (response) => {
          this.charactersData = response;
        },
        error: (error) => {
          console.error('characters error', error);
          this.errorMessage = 'Error al cargar personajes. Revisa la consola o intenta de nuevo.';
          this.charactersData = { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
        }
      });
  }

  onSearch(): void {
    this.loadCharacters(1);
  }

  trackByChar(index: number, character: { id: number }): number {
    return character.id;
  }
}
