import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Todo } from '../Models/todo.model';
import { Title } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private apiUrl = `${environment.apiUrl}/todos`;

  constructor(private http: HttpClient) { }

  // Obtener todas las tareas
  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.apiUrl);
  }

  // Agregar una nueva tarea
  addTodo(title: string): Observable<Todo> {
    const newTodo = { title, completed: false };
    return this.http.post<Todo>(this.apiUrl, newTodo);
  }

  //Cambiar estado de completado
  toggleTodo(todo: Todo): Observable<any> {
    const updateTodo = { ...todo, completed: !todo.completed };
    return this.http.put(`${this.apiUrl}/{todo.id}`, updateTodo)
  }

  //Eliminar tarea
  deleteTodo(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
