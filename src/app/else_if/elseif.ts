import { Component } from "@angular/core";

@Component({
selector: 'app-elseif',
templateUrl: './elseif.html',
})


export class Ifelsecomponent {
    color = 1;
    handle(val:number){
        this.color = val;
    }

    handleinput(event: Event){
     console.log((event.target as HTMLInputElement).value)
     this.color = parseInt((event.target as HTMLInputElement).value)
    }
}