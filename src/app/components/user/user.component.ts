import { Component,signal,computed, Input,input,  Output, EventEmitter,output } from '@angular/core';
import { DUMMY_USERS } from '../../../DummyUser';
import { CommonModule } from '@angular/common';
import { IUser } from './User.model';
import { Card } from '../shared/card/card';

// const randomIndex=Math.floor(Math.random()*DUMMY_USERS.length);
@Component({
  selector: 'app-user',
  imports: [CommonModule,Card],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})

export class User {

  // ImagePath=computed(()=>'assets/users/users/' + this.selectedUser().avatar);
  //decorator approach
  // @Input({required:true}) id!:string
  // @Input({required:true}) avatar!:string;
  // @Input({required:true}) name!:string;

  @Input({required:true}) user! : IUser;
  @Input({required:true}) Selected!:boolean;
  @Output() select=new EventEmitter<string>();
 
  // select=output<string>();

  //input function create signals unlike output function
  //signal approach
  // avatar=input.required();
  // name=input.required<string>();
  // //input signals are read only and cannot be changed inside user component
  // ImagePath=computed(()=>'assets/users/users/' + this.avatar());
  get ImagePath(){
    return 'assets/users/users/' + this.user.avatar;
  }
  onSelectUser(){
  //  this.avatar.set();
  this.select.emit(this.user.id);
  }
}
