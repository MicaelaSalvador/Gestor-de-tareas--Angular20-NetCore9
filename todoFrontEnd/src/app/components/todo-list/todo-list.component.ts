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
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-list',
  imports: [MatProgressBarModule, MatListModule, MatCheckboxModule, MatButtonModule, MatIconModule, CommonModule, TodoFormComponent, MatInputModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.scss'
})

export class TodoListComponent implements OnInit {

  todos: Todo[] = [];
  loading = false;

  constructor(private todoService: TodoService) { }


  ngOnInit(): void {
    this.getTodos();
  }

  getTodos() {
    this.todoService.getTodos().subscribe(data => this.todos = data);
  }

  toggleComplete(todo: Todo) {
    this.todoService.updateTodo({ ...todo, completed: !todo.completed })
      .subscribe(() => this.getTodos());
  }

  deleteTodo(id: number) {
    this.todoService.deleteTodo(id).subscribe(() => this.getTodos());
  }
}
