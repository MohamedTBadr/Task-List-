import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { ITask } from './Task.model';
import { Card } from "../../shared/card/card";
import { TaskService } from '../task.service';
@Component({
  selector: 'app-task',
  imports: [CommonModule, Card,DatePipe],
  templateUrl: './task.component.html',
  styleUrl: './task.css'
})

export class Task {

@Input({required:true}) Task!:ITask;
private TaskService=inject(TaskService)
onCompleteTask(){
  this.TaskService.CompleteTask(this.Task.id)
}
}
