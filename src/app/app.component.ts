import { Component } from '@angular/core';
import { LoginPanelComponent } from './login-panel.component';
import { SettingsPanelComponent } from './settings-panel.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LoginPanelComponent, SettingsPanelComponent],
  template: `
    <div class="page">
      <header class="topbar">
        <h1>Section 3 - Why Components Are Key</h1>
        <p>A reusable PrimaryButtonComponent is used in different contexts.</p>
      </header>

      <main class="content">
        <section class="section">
          <h2>Reusable Button Demo</h2>
          <div class="demo-row">
            <app-login-panel></app-login-panel>
            <app-settings-panel></app-settings-panel>
          </div>
        </section>
      </main>
    </div>
  `,
  styles: [`
    .page {
      min-height: 100vh;
    }

    .topbar {
      padding: 1rem 1.5rem;
      background: #111827;
      color: #f9fafb;
    }

    .content {
      padding: 1.5rem;
      max-width: 900px;
      margin: 0 auto;
    }

    .section {
      background: #ffffff;
      border-radius: 0.75rem;
      padding: 1.25rem 1.5rem;
      margin-bottom: 1.25rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    .demo-row {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-top: 1rem;
    }
  `]
})
export class AppComponent {}
