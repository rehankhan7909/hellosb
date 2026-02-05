import { Component } from "@angular/core";



@Component({
    selector: "switch-app",
    templateUrl: "./switch.html"
})
export class switchcomponent{
    color= "blue"
    handlecolor(val:string){
     this.color= val;
    }

    changecolor(event:Event){
       this.color=(event.target as HTMLInputElement).value
       
    }
}