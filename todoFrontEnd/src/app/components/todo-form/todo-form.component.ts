import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-todo-form',
  imports: [MatFormFieldModule, MatButtonModule, ReactiveFormsModule, MatInputModule, CommonModule, FormsModule],
  templateUrl: './todo-form.component.html',
  styleUrl: './todo-form.component.scss'
})
export class TodoFormComponent {
  title = '';
  @Output() todoAdded = new EventEmitter<void>();

  constructor(private todoService: TodoService) { }

  addTodo() {
    if (!this.title.trim()) return;

    this.todoService.addTodo({ title: this.title, completed: false })
      .subscribe(() => {
        this.title = '';
        this.todoAdded.emit();
      });
  }
}
