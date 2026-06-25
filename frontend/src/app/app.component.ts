import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav>

      <a routerLink="/employees">
        Employee Management
      </a>

      |

      <a routerLink="/tasks">
        Task Management
      </a>

    </nav>

    <hr>

    <router-outlet></router-outlet>
  `
})
export class AppComponent {
}
