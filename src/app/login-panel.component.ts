
import { Component } from '@angular/core';
import { PrimaryButtonComponent } from './primary-button.component';

@Component({
  selector: 'app-login-panel',
  standalone: true,
  imports: [PrimaryButtonComponent],
  template: `
    <section class="panel">
      <h2>Login</h2>
      <!-- form fields would go here -->
      <app-primary-button label="Sign in"></app-primary-button>
    </section>
  `,
  styles: [`
    .panel {
      border-radius: 8px;
      border: 1px solid #e5e7eb;
      padding: 1rem;
      background: #ffffff;
      min-width: 220px;
    }
  `]
})
export class LoginPanelComponent {}
