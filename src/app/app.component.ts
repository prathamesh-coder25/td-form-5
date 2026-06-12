import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'td-form-5';

  @ViewChild('studentform') studentform!:NgForm
   GenderArr=["Male", "Female", "Other"]
   CourseArr=['Angular Developer', 'NodeJs Developer', 'FullStack Developer']

  onSubmit(){
    if(this.studentform.invalid){
      this.studentform.control.markAllAsTouched()
    }
    console.log(this.studentform);
    
  }
}
