import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { TaskRequest } from '../models/task-request';
import { TaskResponse } from '../models/task-response';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private apiUrl = 'http://localhost:8080/tasks';

  constructor(private http: HttpClient) {}

  getAllTasks(): Observable<TaskResponse[]> {
    return this.http.get<TaskResponse[]>(this.apiUrl);
  }

  createTask(request: TaskRequest): Observable<TaskResponse> {
    return this.http.post<TaskResponse>(
      this.apiUrl,
      request
    );
  }

  updateTask(
    id: number,
    request: TaskRequest
  ): Observable<TaskResponse> {

    return this.http.put<TaskResponse>(
      `${this.apiUrl}/${id}`,
      request
    );
  }

  deleteTask(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}
