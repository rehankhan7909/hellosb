import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Ifelse } from "./ifelse/ifelse";
import { Ifelsecomponent } from "./else_if/elseif";
import { switchcomponent } from "./switch_case/switchcompnent";
import { appforloop } from "./forloop/forloop";
import { Signals } from "./signals/signalscomponent";
import { effectapp } from "./effact/effect";
import { todoapp } from "./todo-list/todo";

@Component({
  selector: 'app-root',
  imports: [Ifelse, Ifelsecomponent, switchcomponent, appforloop, Signals, effectapp, todoapp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular_event');
  handleEvent(event:Event){
    console.log("Called component",event.type),
    console.log("called",(event.target as HTMLInputElement).value )
  }


     name = ""
     displayname="";
    getinputhandle(event:Event){
       this.name  = ((event.target as HTMLInputElement).value)
    }
    show(){
      this.displayname = this.name
    }

    setname(){
      this.name="sam"
    }

    // get email
    email = "";
    getmail(val:string){
      console.log(val)
      this.email= val
    }

     setmail(){
      this.email= "rehan@gmail.com"
    }
}
