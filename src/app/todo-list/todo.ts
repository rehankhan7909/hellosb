import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";



@Component({
    selector:"todo-app",
    templateUrl: "./todo.html",
    styleUrl:"./todo.css",
    imports: [FormsModule]
})
export class todoapp{

    task=""; 
    tasklist:{id:number,task:string}[]=[]

    addtask(){
         this.tasklist.push({id:this.tasklist.length+1,task:this.task})
         console.log(this.tasklist  )
    }
    habdledelete(id:number){
        this.tasklist = this.tasklist.filter(item => item.id !== id);
    }

}