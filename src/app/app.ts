import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Student } from './student';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  studentForm: FormGroup | any;
  allStudents: any;

  constructor(private fb: FormBuilder, private studentService: Student) {}

  ngOnInit() {
    this.initForm();
    this.getAllStudent();
  }

  initForm() {
    this.studentForm = this.fb.group({
      name: [''],
      email: [''],
      password: [''],
    });
  }

  getAllStudent() {
    this.studentService.getStudents().subscribe((res: any) => {
      console.log(res);
      this.allStudents = res;
    });
  }

  addStudent() {
    const studentData = this.studentForm.value;
    this.studentService.addStudent(studentData).subscribe((res: any) => {
      console.log('Student added:', res);
      this.getAllStudent(); // Refresh the student list after adding a new student
    });
  }

  onDSubmit() {
    this.addStudent();
  }
}
