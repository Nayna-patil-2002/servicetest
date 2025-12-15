import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UniqService } from '../../service/uniq.service';
import { PostService } from '../../service/post.service';
import { Ipost } from '../../model/user';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-postform',
  templateUrl: './postform.component.html',
  styleUrls: ['./postform.component.scss']
})
export class PostformComponent implements OnInit {
  postForm!:FormGroup
  isInEditMode:boolean=false;
  editIDob!:Ipost
  constructor(
    private _uniq:UniqService,
    private _postService:PostService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.createPostForm()
    this.editObj()
  }

  createPostForm(){
    this.postForm=new FormGroup({
      title:new FormControl(null, [Validators.required]),
      body:new FormControl(null, [Validators.required]),
    })
  }

  onPostAdd(){
    if(this.postForm.valid){
     let obj={...this.postForm.value, id:this._uniq.Uuid()}
     this._postService.createPost(obj)
      this._snackbar.openSnackbar(`This ${obj.title} addded successfully.`)
      this.postForm.reset()
    }
  }

  editObj(){
   this._postService.editPost$ 
    .subscribe({
      next:res=>{
        console.log(res)
        this.editIDob=res
        this.postForm.patchValue(res)
        this.isInEditMode=true
      },
      error:err=>{
        console.log(err)
      }
    })
  }

  onUpdate(){
    if(this.postForm.valid){
      let updateobj={...this.postForm.value, id:this.editIDob.id}
      this._postService.onUpdate(updateobj)
      this.postForm.reset()
      this._snackbar.openSnackbar(`This ${updateobj.title} updated successfully.`)
      this.isInEditMode=false
    }
    
  }

}
