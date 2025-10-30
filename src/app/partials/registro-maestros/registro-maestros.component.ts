import { Component, Input, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { FacadeService } from 'src/app/services/facade.service';
import { MaestrosService } from 'src/app/services/maestros.service';

@Component({
  selector: 'app-registro-maestros',
  templateUrl: './registro-maestros.component.html',
  styleUrls: ['./registro-maestros.component.scss']
})
export class RegistroMaestrosComponent implements OnInit {

  @Input() rol: string = "";
  @Input() datos_user: any = {};

  public maestro: any = {};
  public errors: any = {};
  public editar: boolean = false;
  public token: string = "";
  public idUser: number = 0;

  //Para contraseñas
  public hide_1: boolean = false;
  public hide_2: boolean = false;
  public inputType_1: string = 'password';
  public inputType_2: string = 'password';

  // Select de áreas
  public areas: any[] = [
    { value: '1', viewValue: 'Desarrollo Web' },
    { value: '2', viewValue: 'Programación' },
    { value: '3', viewValue: 'Bases de datos' },
    { value: '4', viewValue: 'Redes' },
    { value: '5', viewValue: 'Matemáticas' },
  ];

  // Lista de materias con checkbox
  public materias: any[] = [
    { value: '1', nombre: 'Aplicaciones Web' },
    { value: '2', nombre: 'Programación 1' },
    { value: '3', nombre: 'Bases de datos' },
    { value: '4', nombre: 'Tecnologías Web' },
    { value: '5', nombre: 'Minería de datos' },
    { value: '6', nombre: 'Desarrollo móvil' },
    { value: '7', nombre: 'Estructuras de datos' },
    { value: '8', nombre: 'Administración de redes' },
    { value: '9', nombre: 'Ingeniería de Software' },
    { value: '10', nombre: 'Administración de S.O.' },
  ];

  constructor(
    private router: Router,
    private location: Location,
    public activatedRoute: ActivatedRoute,
    private facadeService: FacadeService,
    private maestrosService: MaestrosService
  ) { }

  ngOnInit(): void {
    this.maestro = this.maestrosService.esquemaMaestro();
    this.maestro.rol = this.rol;
    console.log("Datos maestro:", this.maestro);
  }

  public regresar() {
    this.location.back();
  }

  public registrar() {
    // Validaciones del formulario
    this.errors = {};
    this.errors = this.maestrosService.validarMaestro(this.maestro, this.editar);
    if (Object.keys(this.errors).length > 0) {
      return false;
    }

    // Verificar coincidencia de contraseñas
    if (this.maestro.password != this.maestro.confirmar_password) {
      alert('Las contraseñas no coinciden');
      return false;
    }

    // Registrar maestro
    this.maestrosService.registrarMaestro(this.maestro).subscribe({
      next: (response: any) => {
        alert('Maestro registrado con éxito');
        console.log("Maestro registrado", response);

        if (this.token != "") {
          this.router.navigate(['maestros']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (error: any) => {
        if (error.status === 422) {
          this.errors = error.error.errors;
        } else {
          alert('Error al registrar el maestro');
          console.error(error);
        }
      }
    });
  }

  public actualizar() {
    // Pendiente (PUT)
  }

  // Funciones para password
  public showPassword() {
    this.inputType_1 = this.inputType_1 === 'password' ? 'text' : 'password';
    this.hide_1 = !this.hide_1;
  }

  public showPwdConfirmar() {
    this.inputType_2 = this.inputType_2 === 'password' ? 'text' : 'password';
    this.hide_2 = !this.hide_2;
  }

  // Manejo de fecha
  public changeFecha(event: any) {
    this.maestro.fecha_nacimiento = event.value.toISOString().split("T")[0];
  }

  // Checkbox materias
  public checkboxChange(event: any) {
    console.log("Evento: ", event);

    // Asegurar que el array existe
    if (!this.maestro.materias_json) {
      this.maestro.materias_json = [];
    }

    if (event.checked) {
      this.maestro.materias_json.push(event.source.value);
    } else {
      console.log(event.source.value);
      this.maestro.materias_json.forEach((materia: string, i: number) => {
        if (materia == event.source.value) {
          this.maestro.materias_json.splice(i, 1);
        }
      });
    }

    console.log("Array materials: ", this.maestro);
  }

  // Función para revisar selección
  public revisarSeleccion(nombre: string) {
    if (this.maestro.materias_json) {
      var busqueda = this.maestro.materias_json.find((element: string) => element == nombre);
      if (busqueda != undefined) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  // Solo letras
  public soloLetras(event: KeyboardEvent) {
    const charCode = event.key.charCodeAt(0);
    if (
      !(charCode >= 65 && charCode <= 90) && // Mayúsculas
      !(charCode >= 97 && charCode <= 122) && // Minúsculas
      charCode !== 32 // Espacio
    ) {
      event.preventDefault();
    }
  }

  public soloLetrasNumeros(event: KeyboardEvent) {
    const char = event.key;
    // Permitir solo letras y números
    const regex = /^[A-Za-z0-9]$/;

    if (!regex.test(char)) {
      event.preventDefault();
    }
  }
}
