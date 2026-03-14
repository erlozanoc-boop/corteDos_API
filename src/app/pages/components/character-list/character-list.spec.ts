import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { CharacterService } from '../../../core/services/character.service';
import { Characters } from '../../../core/models/Characters';
import { CharacterList } from './character-list';

describe('CharacterList', () => {
  let component: CharacterList;
  let fixture: ComponentFixture<CharacterList>;
  let characterServiceStub: Pick<CharacterService, 'getCharacters'>;

  const mockCharacters: Characters = {
    info: { count: 1, pages: 1, next: null, prev: null },
    results: [
      {
        id: 1,
        name: 'Rick Sanchez',
        status: 'Alive',
        species: 'Human',
        type: '',
        gender: 'Male',
        origin: { name: 'Earth', url: '' },
        location: { name: 'Earth', url: '' },
        image: '',
        episode: [],
        url: '',
        created: '2020-01-01T00:00:00.000Z'
      }
    ]
  };

  beforeEach(async () => {
    characterServiceStub = {
      getCharacters: () => of(mockCharacters)
    };

    await TestBed.configureTestingModule({
      imports: [CharacterList],
      providers: [{ provide: CharacterService, useValue: characterServiceStub }]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CharacterList);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
