export interface ITask{
  id:string,
  title:string,
  description:string,
  completed:boolean,
  date:Date,
  userId:string
}


export interface INewTask{
  title:string,
  summary:string,
  date:string
}