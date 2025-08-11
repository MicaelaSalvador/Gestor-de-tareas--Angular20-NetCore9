import { Component, OnInit } from '@angular/core';
import { Todo } from '../../Models/todo.model';
import { TodoService } from '../../services/todo.service';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatListModule } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { TodoFormComponent } from '../todo-form/todo-form.component';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-todo-list',
  imports: [MatProgressBarModule, MatListModule, MatCheckboxModule, MatButtonModule, MatIconModule,CommonModule,TodoFormComponent,MatInputModule],
  templateUrl: './todo-list.component.html',
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  loading = false;

  constructor(private todoService: TodoService) { }


  ngOnInit(): void {
    this.getTodos();
  }

  getTodos() {
    this.loading = true;
    this.todoService.getTodos().subscribe({
      next: (data) => {
        this.todos = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al obtener tareas', err);
        this.loading = false;
      }
    });
  }

  onTodoAdded(){
    this.getTodos(); //refresca cuando se agrega una nueva tarea
  }

  toggle(todo: Todo) {
    this.todoService.toggleTodo(todo).subscribe({
      next: () => this.getTodos(),
      error: (err) => console.error('Error aal cambiar estado', err)
    });
  }

  delete(id: number) {
    this.todoService.deleteTodo(id).subscribe({
      next: () => this.getTodos(),
      error: (err) => console.error('Error al eliminar', err)
    });
  }

}
