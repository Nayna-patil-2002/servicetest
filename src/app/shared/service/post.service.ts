import { Injectable } from '@angular/core';
import { Ipost } from '../model/user';
import { postArray } from '../const/user';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  postObj:Array<Ipost>=postArray
  editPost$:Subject<Ipost>=new Subject()
  constructor() { }

  fetchallpost():Observable<Ipost[]>{
     return of(this.postObj)
  }

  createPost(post:Ipost){
    this.postObj.push(post)
  }

  removePost(post:Ipost){
  let getIndex=this.postObj.findIndex(p=>p.id===post.id)
  this.postObj.splice(getIndex, 1)
  }

  onUpdate(post:Ipost){
   let getIndex=this.postObj.findIndex(p=>p.id===post.id)
   this.postObj[getIndex]=post
  }
}
