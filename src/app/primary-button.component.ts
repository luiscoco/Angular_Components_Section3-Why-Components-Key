
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  standalone: true,
  template: `
    <button class="primary" type="button">
      {{ label }}
    </button>
  `,
  styles: [`
    .primary {
      border: none;
      border-radius: 4px;
      padding: 0.5rem 1rem;
      font-weight: 600;
      background: #1976d2;
      color: white;
      cursor: pointer;
    }

    .primary:hover {
      background: #0d47a1;
    }
  `]
})
export class PrimaryButtonComponent {
  @Input() label = 'Click';
}
