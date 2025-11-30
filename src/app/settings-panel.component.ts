
import { Component } from '@angular/core';
import { PrimaryButtonComponent } from './primary-button.component';

@Component({
  selector: 'app-settings-panel',
  standalone: true,
  imports: [PrimaryButtonComponent],
  template: `
    <section class="panel">
      <h2>Settings</h2>
      <!-- settings form would go here -->
      <app-primary-button label="Save changes"></app-primary-button>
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
export class SettingsPanelComponent {}
