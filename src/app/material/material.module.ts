import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MatSnackBarModule,
    MatButtonModule,
   MatDialogModule
  ],
  exports:[
    MatSnackBarModule,
    MatButtonModule,
    MatDialogModule
  ]
})
export class MaterialModule { }
