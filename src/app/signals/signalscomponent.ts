import { Component, computed, effect, signal, WritableSignal } from "@angular/core";
import { Signal } from "@angular/core";


@Component({
    selector:"app-signal",   
    templateUrl: "./signals.html"

})



export class Signals{
count = signal(90);
x= 10;

constructor(){
    effect(()=>{
        console.log(this.count( ))
    })
}


updatevalue(val:string){
    if(val == 'inc'){
   this.count.set(this.count()+1)
    }else{
        this.count.set(this.count()-1 )
    }

}

data:WritableSignal<number|string>= signal(10);
valwww : Signal<number|string>=computed(()=>"kkk" )

updatetypes(){
  this.data.set("rehan");
//   this.data.update((val)=>val+1). use set method because both dt present
}

//  change the computed signal value on dependencies 

r=signal(10);
j=signal(20);
f=computed(()=>this.r()+this.j())

result(){
    console.log(this.f());
    this.r.set(100)
    console.log(this.f())
}



}