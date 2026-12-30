import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AdminAnuncio, AdminDashboard, AdminPage } from '../shared/model/admin.model';
import { AuthService } from '../shared/model/service/auth.service';
import { AdminService } from '../shared/model/service/admin.service';
import { AnuncioService } from '../shared/model/service/anuncio.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  dashboard: AdminDashboard | null = null;
  loading = true;
  feedback = '';

  anuncios: AdminAnuncio[] = [];
  page = 0;
  size = 10;
  totalElements = 0;
  totalPages = 0;
  somenteAtivos: boolean | null = null;
  listaLoading = false;
  excluindoId: number | null = null;
  destacandoId: number | null = null;

  constructor(
    private authService: AuthService,
    private adminService: AdminService,
    private anuncioService: AnuncioService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser || currentUser.role !== 'ADMIN') {
      this.router.navigate(['/minha-conta']);
      return;
    }

    this.adminService.carregarDashboard().subscribe({
      next: (dashboard) => {
        this.dashboard = dashboard;
        this.loading = false;
      },
      error: () => {
        this.feedback = 'Não foi possível carregar o painel admin agora.';
        this.loading = false;
      }
    });

    this.carregarAnuncios();
  }

  carregarAnuncios(): void {
    this.listaLoading = true;
    this.adminService.listarAnuncios(this.somenteAtivos, this.page, this.size, 'dataCriacao', 'desc').subscribe({
      next: (page: AdminPage<AdminAnuncio>) => {
        this.anuncios = page.content;
        this.totalElements = page.totalElements;
        this.totalPages = page.totalPages;
        this.listaLoading = false;
      },
      error: () => {
        this.listaLoading = false;
        this.feedback = 'Não foi possível carregar os anúncios.';
      }
    });
  }

  mudarFiltro(valor: boolean | null): void {
    this.somenteAtivos = valor;
    this.page = 0;
    this.feedback = '';
    this.carregarAnuncios();
  }

  irParaPagina(delta: number): void {
    const alvo = this.page + delta;
    if (alvo < 0 || alvo >= this.totalPages) {
      return;
    }
    this.page = alvo;
    this.carregarAnuncios();
  }

  excluirAnuncio(anuncio: AdminAnuncio): void {
    if (this.excluindoId !== null) {
      return;
    }

    const confirmado = window.confirm(`Tem certeza que deseja excluir permanentemente o anúncio "${anuncio.titulo}"?`);
    if (!confirmado) {
      return;
    }

    this.excluindoId = anuncio.id;
    this.anuncioService.excluir(anuncio.id).subscribe({
      next: () => {
        this.excluindoId = null;
        this.snackBar.open('Anúncio excluído.', 'Fechar', { duration: 3000 });
        if (this.anuncios.length === 1 && this.page > 0) {
          this.page -= 1;
        }
        this.carregarAnuncios();
      },
      error: () => {
        this.excluindoId = null;
        this.snackBar.open('Não foi possível excluir o anúncio.', 'Fechar', { duration: 3000 });
      }
    });
  }

  alternarDestaque(anuncio: AdminAnuncio): void {
    if (this.destacandoId !== null) {
      return;
    }

    this.destacandoId = anuncio.id;
    this.adminService.alternarDestaque(anuncio.id, !anuncio.destaque).subscribe({
      next: () => {
        this.destacandoId = null;
        anuncio.destaque = !anuncio.destaque;
        this.snackBar.open(anuncio.destaque ? 'Anúncio destacado.' : 'Destaque removido.', 'Fechar', { duration: 3000 });
      },
      error: () => {
        this.destacandoId = null;
        this.snackBar.open('Não foi possível atualizar o destaque.', 'Fechar', { duration: 3000 });
      }
    });
  }
}