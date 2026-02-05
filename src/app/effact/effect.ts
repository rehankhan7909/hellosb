import { Component, effect, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";



@Component({
    selector:"app-effect",
    templateUrl: "./effect.html",
    imports:[FormsModule]
})

export class effectapp{
    username= signal("rehan")
    displayheading = false;
    count = signal(0);

    constructor(){
        effect(()=>{
            console.log(this.username())
            if(this.count()==2){
             this.displayheading = true
             setTimeout(()=>{
               this.displayheading= false
             },2000  )
            }else{
                this.displayheading= false
            }
        })
    }

    toggleeffect(){
       this.count.set(this.count()+1)
    }

    users= ['john','tony', 'any']
// two way binding code 
    name= ""

}