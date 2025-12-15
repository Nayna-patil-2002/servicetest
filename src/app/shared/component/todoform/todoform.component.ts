import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UniqService } from '../../service/uniq.service';
import { TodoService } from '../../service/todo.service';
import { Itodo } from '../../model/todo';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todoform',
  templateUrl: './todoform.component.html',
  styleUrls: ['./todoform.component.scss']
})
export class TodoformComponent implements OnInit {
   todoForm!:FormGroup
   editObj!:Itodo
   isInEditMode:boolean=false
  constructor(
    private _uniq:UniqService,
    private _todoservice:TodoService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.creteTodoForm()
    this.onEditObJ()
  }

  creteTodoForm(){
    this.todoForm=new FormGroup({
      title:new FormControl(null, [Validators.required])
    })
  }

  ontodoAdd(){
    if(this.todoForm.valid){
    

     let obj={...this.todoForm.value, id:this._uniq.Uuid()}
       console.log(obj)

    this._todoservice.creteTodo(obj)
    this._snackbar.openSnackbar(`This todo ${obj.title} added successfully.`)
    this.todoForm.reset()
    }
  }

   onEditObJ(){
    this._todoservice.edittodo$
      .subscribe({
        next:res=>{
          console.log(res)
          this.todoForm.patchValue(res)
          this.isInEditMode=true
          this.editObj=res
        },
        error:err=>{
          console.log(err)
        }
      })
   }

   onUpdate(){

    if(this.todoForm.valid){
       let updatedObj={...this.todoForm.value, id:this.editObj.id}
       console.log(updatedObj)
       this._todoservice.updateTodo(updatedObj)
       this._snackbar.openSnackbar(`This todo ${updatedObj.title} updated successfully.`)
       this.isInEditMode=false
       this.todoForm.reset()
    }
   
   }

}
