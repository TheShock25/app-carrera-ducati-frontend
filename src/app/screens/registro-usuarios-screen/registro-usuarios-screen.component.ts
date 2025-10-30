import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FacadeService } from 'src/app/services/facade.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-registro-usuarios-screen',
  templateUrl: './registro-usuarios-screen.component.html',
  styleUrls: ['./registro-usuarios-screen.component.scss']
})
export class RegistroUsuariosScreenComponent implements OnInit {

  public tipo: string = "registro-usuarios";
  public user: any = {};
  public editar: boolean = false;
  public rol: string = "";
  public idUser: number = 0;

  // Array para las edades (18-50)
  public edades: number[] = [];

  constructor(
    private location: Location,
    public activatedRoute: ActivatedRoute,
    private router: Router,
    public facadeService: FacadeService,
  ) { }

  ngOnInit(): void {
    this.inicializarEdades();
  }

  // Inicializar el array de edades de 18 a 50
  private inicializarEdades(): void {
    for (let i = 18; i <= 50; i++) {
      this.edades.push(i);
    }
  }

  // Función para regresar a la pantalla anterior
  public goBack() {
    this.location.back();
  }

  // Función para navegar al login
  public irALogin() {
    this.router.navigate(['/']);
  }
}
