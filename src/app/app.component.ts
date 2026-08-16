import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Student {
  id?: number;
  name: string;
  email: string;
  course: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  students: Student[] = [];
  apiUrl = 'http://localhost:8080/student_api';

  name: string = '';
  email: string = '';
  course: string = '';
  editId: number | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getStudents();
  }

  getStudents(): void {
    this.http.get<Student[]>(`${this.apiUrl}/read.php`).subscribe(data => {
      this.students = data;
    });
  }

  saveStudent(): void {
    if (!this.name || !this.email || !this.course) return;

    const studentData: Student = {
      name: this.name,
      email: this.email,
      course: this.course
    };

    if (this.editId !== null) {
      studentData.id = this.editId;
      this.http.post(`${this.apiUrl}/update.php`, studentData).subscribe(() => {
        this.getStudents();
        this.resetForm();
      });
    } else {
      this.http.post(`${this.apiUrl}/create.php`, studentData).subscribe(() => {
        this.getStudents();
        this.resetForm();
      });
    }
  }

  editStudent(s: Student): void {
    this.name = s.name;
    this.email = s.email;
    this.course = s.course;
    this.editId = s.id || null;
  }

  deleteStudent(id: number | undefined): void {
    if (!id) return;
    this.http.post(`${this.apiUrl}/delete.php`, { id }).subscribe(() => {
      this.getStudents();
    });
  }

  resetForm(): void {
    this.name = '';
    this.email = '';
    this.course = '';
    this.editId = null;
  }
}
