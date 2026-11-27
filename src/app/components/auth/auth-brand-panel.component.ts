import { Component } from '@angular/core';

/**
 * Left-hand brand panel shared by the auth pages (login, forgot password).
 * Hidden below the `lg` breakpoint; the pages render a compact header instead.
 */
@Component({
  selector: 'app-auth-brand-panel',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <aside class="relative hidden lg:flex flex-col justify-between overflow-hidden bg-primary-container text-on-primary-container p-12 xl:p-16">
      <!-- Soft tonal shapes -->
      <div class="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-m3-primary/10" aria-hidden="true"></div>
      <div class="pointer-events-none absolute -bottom-32 -right-20 w-[28rem] h-[28rem] rotate-12 rounded-[5rem] bg-m3-primary/10" aria-hidden="true"></div>

      <!-- Brand -->
      <div class="relative flex items-center gap-3">
        <span class="inline-flex items-center justify-center w-12 h-12 rounded-m3-md bg-surface-container-lowest p-1.5">
          <img src="logo.png" alt="" class="w-full h-full object-contain" />
        </span>
        <div>
          <p class="text-title-md text-on-primary-container">Congregation Tools</p>
          <p class="text-body-sm text-on-primary-container/70">Bolaoen Congregation</p>
        </div>
      </div>

      <!-- Message -->
      <div class="relative max-w-md">
        <h2 class="text-headline-lg xl:text-display-sm text-on-primary-container">
          One place for your congregation's records.
        </h2>
        <p class="mt-4 text-body-md xl:text-body-lg text-on-primary-container/80">
          Keep service reports, attendance and meeting assignments organized, accurate and ready when you need them.
        </p>

        <ul class="mt-10 space-y-4">
          <li class="flex items-center gap-3">
            <span class="inline-flex items-center justify-center w-10 h-10 rounded-m3-md bg-m3-primary text-on-primary">
              <span class="mi mi-fill" aria-hidden="true">group</span>
            </span>
            <div>
              <p class="text-title-sm text-on-primary-container">Publishers Record</p>
              <p class="text-body-sm text-on-primary-container/70">Manage publisher service records</p>
            </div>
          </li>
          <li class="flex items-center gap-3">
            <span class="inline-flex items-center justify-center w-10 h-10 rounded-m3-md bg-m3-primary text-on-primary">
              <span class="mi mi-fill" aria-hidden="true">event_available</span>
            </span>
            <div>
              <p class="text-title-sm text-on-primary-container">Attendance Record</p>
              <p class="text-body-sm text-on-primary-container/70">Track and average meeting attendance</p>
            </div>
          </li>
          <li class="flex items-center gap-3">
            <span class="inline-flex items-center justify-center w-10 h-10 rounded-m3-md bg-m3-primary text-on-primary">
              <span class="mi" aria-hidden="true">checklist</span>
            </span>
            <div>
              <p class="text-title-sm text-on-primary-container">Meeting Scheduler</p>
              <p class="text-body-sm text-on-primary-container/70">Midweek meeting assignments</p>
            </div>
          </li>
        </ul>
      </div>

      <!-- Footer -->
      <p class="relative text-body-sm text-on-primary-container/60">&copy; {{ year }} Congregation Tools</p>
    </aside>
  `,
})
export class AuthBrandPanelComponent {
  protected readonly year = new Date().getFullYear();
}
