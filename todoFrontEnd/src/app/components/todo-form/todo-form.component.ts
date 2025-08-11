import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-todo-form',
  imports: [MatFormFieldModule,MatButtonModule,ReactiveFormsModule,MatInputModule,CommonModule],
  templateUrl: './todo-form.component.html',
  styleUrl: './todo-form.scss'
})
export class TodoFormComponent {
  titleControl = new FormControl('', Validators.required);

  @Output() todoAdded = new EventEmitter<void>();

  constructor(private todoServicie: TodoService) { }

  addTodo() {
    if (this.titleControl.valid) {
      this.todoServicie.addTodo(this.titleControl.value!).subscribe({
        next: () => {
          this.titleControl.reset();
          this.todoAdded.emit(); //notifica al padre que se agrego una tarea
        },
        error: (err) => console.error('Error al agregar tarea', err)
      });
    }
  }

}
