import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/todo';
import { TodoService } from '../../service/todo.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss']
})
export class TodolistComponent implements OnInit {
   TodoObJ:Array<Itodo>=[]
  constructor(
    private _todoService:TodoService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {

    this.fetChAllTodo()
  }

  fetChAllTodo(){
   this._todoService.fetchTodo()
   .subscribe({
    next:res=>{
      console.log(res)
      this.TodoObJ=res
    },
    error:err=>{
      console.log(err)
    }
   })
  }

  onRemove(todo:Itodo){

    let getConfirm=confirm(`Are you sure you want to remove this todo?`)
    if(getConfirm){
      this._todoService.removeTodo(todo)
    this._snackbar.openSnackbar(`This todo ${todo.title} removed successfully.`)
    }
    
  }

  onEdit(todo:Itodo){
    this._todoService.edittodo$.next(todo)
  }

}
