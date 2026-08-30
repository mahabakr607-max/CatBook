import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app';
import { AppRoutingModule } from './routing.module';

import { NavbarComponent } from './components/navbar/navbar';
import { FooterComponent } from './components/footer/footer';
import { UserDataComponent } from './components/user-data/user-data';
import { PostsComponent } from './components/posts/posts';
import { LoginComponent } from './components/login/login';
import { AddPostComponent } from './components/add-post/add-post';
import { ProfileComponent } from './components/profile/profile';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    UserDataComponent,
    PostsComponent,
    LoginComponent,
    AddPostComponent,
    ProfileComponent
  ],

  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],

  providers: [],

  bootstrap: [AppComponent]
})
export class AppModule {}

