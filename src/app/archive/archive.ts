import { Component, OnInit } from '@angular/core';
import { Task } from '../task';
import { Tasks } from '../tasks';

@Component({
  selector: 'app-archive',
  imports: [],
  templateUrl: './archive.html',
  styleUrl: './archive.css',
})
export class Archive implements OnInit {
  tasks: Task[] = [];

  constructor(private tasksService: Tasks) {
  }

  ngOnInit(): void {
    this.tasksService.index(true).subscribe((tasks: Task[]) => {
      this.tasks = tasks;
    });
  }

  delete(task: Task): void {
    this.tasksService.delete(task).subscribe(() => {
      this.ngOnInit();
    });
  }
}
