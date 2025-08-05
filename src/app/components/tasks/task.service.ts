import { Injectable } from "@angular/core";
import { NewTask } from "./new-task/new-task.component";
import { INewTask } from "./task/Task.model";


@Injectable({providedIn:'root'})
export class TaskService{



private Tasks=[{  id:'t1',
  title:'Task 1',
  description:'Description 1',
  completed:false,
  date:new Date(),
  userId:'u1'
},{
  id:'t2',
  title:'Task 2',
  description:'Description 2',
  completed:true,
  date:new Date(),
  userId:'u1'
},
{
  id:'t2',
  title:'Task 2',
  description:'Description 2',
  completed:true,
  date:new Date(),
  userId:'u2'
},
{
  id:'t2',
  title:'Task 2',
  description:'Description 2',
  completed:true,
  date:new Date(),
  userId:'u2'
},
{
  id:'t2',
  title:'Task 2',
  description:'Description 2',
  completed:true,date:new Date(),userId:'u3'},]



  /**
   *
   */
  constructor() {
const Tasks=localStorage.getItem('Tasks');
if(Tasks){
  this.Tasks=JSON.parse(Tasks);

}
  }
getUserTasks(userId:string){
  return this.Tasks.filter(t=>t.userId===userId);
}

addTask(NewTask:INewTask,userId:string){

this.Tasks.unshift({
  id:Math.random().toString(),
  title:NewTask.title,
  description:NewTask.summary,
  completed:false,
  date:new Date(NewTask.date),
  userId:userId

})
this.SaveTasks();
}



CompleteTask(id:string){
  this.Tasks=this.Tasks.filter(t=>t.id!==id);
  this.SaveTasks();
}


private SaveTasks(){
  localStorage.setItem('Tasks',JSON.stringify(this.Tasks));
}
};
