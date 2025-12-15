import { Injectable } from '@angular/core';
import { MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
    private Matsnack:MatSnackBar
  ) { }


  matConfig:MatSnackBarConfig={
    duration:3000,
    horizontalPosition:'left',
    verticalPosition:'top'
  }

  openSnackbar(msg:string ){
    this.Matsnack.open(msg, "close", this.matConfig)
  }

}
