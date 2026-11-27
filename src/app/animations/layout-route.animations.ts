import { animate, query, style, transition, trigger } from '@angular/animations';

/**
 * Route outlet transitions inside `LayoutComponent`, following Material 3 motion.
 * Dashboard ↔ Search uses a shared-axis horizontal slide; other navigations use fade-through.
 */
const EMPHASIZED_DECELERATE = 'cubic-bezier(0.05, 0.7, 0.1, 1)';

export const layoutRouteAnimations = trigger('layoutRouteAnimations', [
  transition('void => *', [enterFadeThrough()]),
  transition('DashboardPage => SearchPage', [enterSharedAxis('1.875rem')]),
  transition('SearchPage => DashboardPage', [enterSharedAxis('-1.875rem')]),
  transition('* => *', [enterFadeThrough()]),
]);

/** Shared axis (X): the new page slides 30px along the navigation direction while fading in. */
function enterSharedAxis(offset: string) {
  return query(':enter', [
    style({ opacity: 0, transform: `translateX(${offset})` }),
    animate(`300ms ${EMPHASIZED_DECELERATE}`, style({ opacity: 1, transform: 'none' })),
  ], { optional: true });
}

/** Fade-through: the new page fades in while scaling up from 96%. */
function enterFadeThrough() {
  return query(':enter', [
    style({ opacity: 0, transform: 'scale(0.96)', transformOrigin: '50% 0' }),
    animate(`280ms 40ms ${EMPHASIZED_DECELERATE}`, style({ opacity: 1, transform: 'none' })),
  ], { optional: true });
}
