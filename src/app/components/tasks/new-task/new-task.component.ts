import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { sign } from 'crypto';
import { INewTask }  from '../task/Task.model';
import { TaskService } from '../task.service';
@Component({
  selector: 'app-new-task',
  imports: [CommonModule,FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTask {
  @Input({required:true}) Userid!:string
@Output() close=new EventEmitter<void>();
// @Output() add= new EventEmitter<INewTask>();
enteredTitle='';
enteredSummary='';
enteredDate='';
private TaskService=inject(TaskService);

  onSubmit(){
this.TaskService.addTask({
  title:this.enteredTitle,
  summary:this.enteredSummary,
  date:this.enteredDate
},this.Userid)
this.close.emit();
 }

  onCloseAddTask(){
    this.close.emit();
  }


}
