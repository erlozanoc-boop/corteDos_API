import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map } from 'rxjs';
import { Characters } from '../models/Characters'; 


@Injectable({
  providedIn: 'root'
})
export class CharacterService {

  constructor(private http: HttpClient) { }

  getCharacters(page = 1, name?: string, status?: string): Observable<Characters> {
    const params: Record<string, string> = { page: String(page) };
    if (name) {
      params['name'] = name;
    }
    if (status) {
      params['status'] = status;
    }

    return this.http.get<Characters>('https://rickandmortyapi.com/api/character', { params }).pipe(
      catchError(() =>
        this.http.get<Characters>('characters.json').pipe(
          map((data) => {
            const pageSize = 20;
            let results = data.results ?? [];

            if (name) {
              const needle = name.toLowerCase();
              results = results.filter((c) => c.name.toLowerCase().includes(needle));
            }
            if (status) {
              const normalized = status.toLowerCase();
              results = results.filter((c) => c.status.toLowerCase() === normalized);
            }

            const count = results.length;
            const pages = count === 0 ? 0 : Math.max(1, Math.ceil(count / pageSize));
            const start = (page - 1) * pageSize;
            const paged = results.slice(start, start + pageSize);

            return {
              info: {
                count,
                pages,
                next: page < pages ? `?page=${page + 1}` : null,
                prev: page > 1 ? `?page=${page - 1}` : null
              },
              results: paged
            };
          })
        )
      )
    );
  }
}
