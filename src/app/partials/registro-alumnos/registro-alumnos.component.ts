import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { AlumnosService } from 'src/app/services/alumnos.service';
import { FacadeService } from 'src/app/services/facade.service';

@Component({
  selector: 'app-registro-alumnos',
  templateUrl: './registro-alumnos.component.html',
  styleUrls: ['./registro-alumnos.component.scss']
})
export class RegistroAlumnosComponent implements OnInit {

  @Input() rol: string = "";
  @Input() datos_user: any = {};

  public alumno: any = {};
  public errors: any = {};
  public editar: boolean = false;
  public token: string = "";
  public idUser: number = 0;

  // Para contraseñas
  public hide_1: boolean = false;
  public hide_2: boolean = false;
  public inputType_1: string = 'password';
  public inputType_2: string = 'password';

  constructor(
    private location: Location,
    public activatedRoute: ActivatedRoute,
    private alumnosService: AlumnosService,
    private facadeService: FacadeService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.alumno = this.alumnosService.esquemaAlumno();
    // Rol del usuario
    this.alumno.rol = this.rol;

    console.log("Datos alumno: ", this.alumno);
  }

  //Regresar a la vista anterior
  public regresar() {
    this.location.back();
  }

  public registrar() {
    // Validaciones del formulario
    this.errors = {};
    this.errors = this.alumnosService.validarAlumno(this.alumno, this.editar);
    if (Object.keys(this.errors).length > 0) {
      return false;
    }

    // Verificar coincidencia de contraseñas
    if (this.alumno.password != this.alumno.confirmar_password) {
      alert('Las contraseñas no coinciden');
      return false;
    }

    if (this.alumno.fecha_nacimiento) {
      // Si la fecha viene en formato dd/mm/aaaa, convertir a aaaa-mm-dd
      if (this.alumno.fecha_nacimiento.includes('/')) {
        const partes = this.alumno.fecha_nacimiento.split('/');
        if (partes.length === 3) {
          this.alumno.fecha_nacimiento = `${partes[2]}-${partes[1]}-${partes[0]}`;
        }
      }
    }

    // Enviar datos al backend
    this.alumnosService.registrarAlumno(this.alumno).subscribe({
      next: (response: any) => {
        alert('Alumno registrado con éxito');
        console.log("Alumno registrado", response);

        // Si tiene token, va al listado de alumnos, sino al login
        if (this.token != "") {
          this.router.navigate(['alumnos']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (error: any) => {
        if (error.status === 422) {
          this.errors = error.error.errors;
        } else {
          alert('Error al registrar el alumno');
          console.error(error);
        }
      }
    });
  }

  // (pendiente) Actualizar alumno
  public actualizar() { }

  // Mostrar/ocultar contraseñas
  public showPassword() {
    if (this.inputType_1 == 'password') {
      this.inputType_1 = 'text';
      this.hide_1 = true;
    } else {
      this.inputType_1 = 'password';
      this.hide_1 = false;
    }
  }

  public showPwdConfirmar() {
    if (this.inputType_2 == 'password') {
      this.inputType_2 = 'text';
      this.hide_2 = true;
    } else {
      this.inputType_2 = 'password';
      this.hide_2 = false;
    }
  }

  //Conversión de fecha a formato correcto
public changeFecha(event: any) {
  if (event.value) {
    // Asegurar que siempre se envíe en formato YYYY-MM-DD
    const fecha = new Date(event.value);
    const año = fecha.getFullYear();
    const mes = ('0' + (fecha.getMonth() + 1)).slice(-2);
    const dia = ('0' + fecha.getDate()).slice(-2);
    this.alumno.fecha_nacimiento = `${año}-${mes}-${dia}`;
  }
}
  // Solo letras
  public soloLetras(event: KeyboardEvent) {
    const charCode = event.key.charCodeAt(0);
    if (
      !(charCode >= 65 && charCode <= 90) &&  // Mayúsculas
      !(charCode >= 97 && charCode <= 122) && // Minúsculas
      charCode !== 32                         // Espacio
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
