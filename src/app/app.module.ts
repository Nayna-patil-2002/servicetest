import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TododadhboardComponent } from './shared/component/tododadhboard/tododadhboard.component';
import { TodolistComponent } from './shared/component/todolist/todolist.component';
import { TodoformComponent } from './shared/component/todoform/todoform.component';
import { StddashboardComponent } from './shared/component/stddashboard/stddashboard.component';
import { StdtableComponent } from './shared/component/stdtable/stdtable.component';
import { StadformComponent } from './shared/component/stadform/stadform.component';
import { PostdashboardComponent } from './shared/component/postdashboard/postdashboard.component';
import { PostComponent } from './shared/component/post/post.component';
import { PostformComponent } from './shared/component/postform/postform.component';
import { MovidashboardComponent } from './shared/component/movidashboard/movidashboard.component';
import { MoviecardComponent } from './shared/component/moviecard/moviecard.component';
import { MovieformComponent } from './shared/component/movieform/movieform.component';
import { GetconfirmComponent } from './shared/component/getconfirm/getconfirm.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './material/material.module';

@NgModule({
  declarations: [
    AppComponent,
    TododadhboardComponent,
    TodolistComponent,
    TodoformComponent,
    StddashboardComponent,
    StdtableComponent,
    StadformComponent,
    PostdashboardComponent,
    PostComponent,
    PostformComponent,
    MovidashboardComponent,
    MoviecardComponent,
    MovieformComponent,
    GetconfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
