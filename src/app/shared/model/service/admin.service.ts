import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AdminAnuncio, AdminDashboard, AdminPage } from '../admin.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private readonly apiUrl = `${environment.apiUrl}/admin`;

  constructor(private http: HttpClient) {}

  carregarDashboard(): Observable<AdminDashboard> {
    return this.http.get<AdminDashboard>(`${this.apiUrl}/dashboard`);
  }

  listarAnuncios(
    somenteAtivos: boolean | null,
    page: number,
    size: number,
    sortBy: string,
    direction: string
  ): Observable<AdminPage<AdminAnuncio>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sortBy', sortBy)
      .set('direction', direction);

    if (somenteAtivos !== null && somenteAtivos !== undefined) {
      params = params.set('ativo', somenteAtivos);
    }

    return this.http.get<AdminPage<AdminAnuncio>>(`${this.apiUrl}/anuncios`, { params });
  }

  alternarDestaque(id: number, destaque: boolean): Observable<AdminAnuncio> {
    return this.http.put<AdminAnuncio>(`${this.apiUrl}/anuncios/${id}/destaque`, { destaque });
  }
}
