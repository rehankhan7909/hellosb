import { Component } from '@angular/core';

@Component({
  selector: 'app-ifelse',
  imports: [],
  templateUrl: './ifelse.html',
  styleUrl: './ifelse.css',
})
export class Ifelse {
display = true
x=10;

hide(){
  this.display = false;
  console.log(":click")
}
show(){
  this.display=true; 
}

toggle(){
  this.display=!this.display;
}
toggletwo= true;
toggletwodiv(){
  this.toggletwo=!this.toggletwo
}
}
