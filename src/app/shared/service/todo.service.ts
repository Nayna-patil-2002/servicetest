import { Injectable } from '@angular/core';
import { Ipost } from '../model/user';
import { todoList } from '../const/todo';
import { Itodo } from '../model/todo';
import { Observable, of, Subject } from 'rxjs';
import { I18nPluralPipe } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
   todoarr:Array<Itodo>=todoList
   edittodo$:Subject<Itodo>=new Subject()

  constructor() { }

  fetchTodo():Observable<Itodo[]>{
   return   of(this.todoarr)
  }

  creteTodo(todo:Itodo){
    this.todoarr.push(todo)
  }

  removeTodo(todo:Itodo){
    let getIndex=this.todoarr.findIndex(t=>t.id===todo.id)
    this.todoarr.splice(getIndex, 1)
  }
  
  updateTodo(todo:Itodo){
    let getIndex=this.todoarr.findIndex(t=>t.id===todo.id)
    this.todoarr[getIndex]=todo
  }
}
