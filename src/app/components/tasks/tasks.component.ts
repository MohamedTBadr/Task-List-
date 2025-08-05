import { Component, Input, Output } from '@angular/core';
import { EventEmitter } from 'stream';
import { Task } from "./task/task.component";
import { CommonModule } from '@angular/common';
import { NewTask } from './new-task/new-task.component';
import { TaskService } from './task.service';
@Component({
  selector: 'app-tasks',
  imports: [Task,CommonModule,NewTask],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class Tasks {
@Input({required:true})  Userid!:string;
@Input({required:true}) name?:string;
IsAddingTask=false;

constructor(private TaskService:TaskService){}

get selectedUserTasks(){
  return this.TaskService.getUserTasks(this.Userid);
}


onCompleteTask(id:string){
  this.TaskService.CompleteTask(id);
}


onStartAddTask(){
this.IsAddingTask=true;
}


onCloseAddTask(){
  this.IsAddingTask=false;
}


}
