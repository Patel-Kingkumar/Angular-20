import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Student {

  apiUrl: string = 'http://localhost:3000/students';
  
  constructor(private http: HttpClient) {}

  getStudents() {
    return this.http.get(this.apiUrl);
  }

  addStudent(student: any) {
    return this.http.post(this.apiUrl, student);
  }

  editStudent(student: any) {
    return this.http.put(`${this.apiUrl}/${student.id}`, student);
  }

  getById(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  deleteStudent(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
