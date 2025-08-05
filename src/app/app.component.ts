import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { User } from './components/user/user.component';
import { DUMMY_USERS } from '../DummyUser';
import { CommonModule } from '@angular/common';
import { Tasks } from './components/tasks/tasks.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Tasks, Header,User,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  protected readonly title = signal('MaxCrs');
  user=DUMMY_USERS;
  selectedUserId:string='';
  get SelectedUser(){
    return this.user.find(u=>u.id==this.selectedUserId)!;
  }
  onSelectUser(id:string){
    this.selectedUserId=id;
  }
}
