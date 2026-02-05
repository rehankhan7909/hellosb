import { Component } from "@angular/core";


@Component({
    selector:'app-foloop',
    templateUrl:'./forloop.html'
})

export class appforloop{
users = ["vickey", "honey", "sonu"] 

students = [
    {name:'John',age:20,email:'john@gmail.com'},
    {name:'sunny',age:20,email:'sun@gmail.com'},
    {name:'sen',age:20,email:'sehn@gmail.com'}

]
}