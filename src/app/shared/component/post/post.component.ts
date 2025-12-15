import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../model/user';
import { PostService } from '../../service/post.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss']
})
export class PostComponent implements OnInit {
   postArr:Array<Ipost>=[]
  constructor(
    private _postservice:PostService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetAllpost()
    
  }
  fetAllpost(){
     this._postservice.fetchallpost()
     .subscribe({
      next:res=>{
        console.log(res)
        this.postArr=res
        console.log(this.postArr)
      },
      error:err=>{
        console.log(err)
      }
     })
  }

  onRemove(p:Ipost){

    let getConfirm=confirm('Are you sure you want to remove this?')
     if(getConfirm){
         this._postservice.removePost(p)
       this._snackbar.openSnackbar(`This post ${p.title} removed Succesfully.`)
     }
   
  }

  onEdit(p:Ipost){
    this._postservice.editPost$.next(p)
  }

  
}
