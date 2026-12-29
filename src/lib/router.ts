import { PageRoute } from '../types';

export interface RouteState {
  route: PageRoute;
  detailId?: string;
}

export function parsePath(pathname: string): RouteState {
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { route: 'home' };
  }

  switch (segments[0]) {
    case 'home':
      return { route: 'home' };
    case 'coming-soon':
      return { route: 'coming-soon' };
    case 'about':
      return { route: 'about' };
    case 'resume':
      return { route: 'resume' };
    case 'portfolio':
      return segments[1]
        ? { route: 'portfolio-detail', detailId: segments[1] }
        : { route: 'portfolio' };
    case 'case-study':
      return segments[1]
        ? { route: 'case-study-detail', detailId: segments[1] }
        : { route: 'case-study' };
    case 'contact':
      return { route: 'contact' };
    case 'privacy-policy':
      return { route: 'privacy-policy' };
    case 'terms-of-service':
      return { route: 'terms-of-service' };
    default:
      return { route: '404' };
  }
}

export function buildPath(route: PageRoute, detailId?: string): string {
  switch (route) {
    case 'coming-soon':
      return '/coming-soon';
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'resume':
      return '/resume';
    case 'portfolio':
      return '/portfolio';
    case 'portfolio-detail':
      return detailId ? `/portfolio/${detailId}` : '/portfolio';
    case 'case-study':
      return '/case-study';
    case 'case-study-detail':
      return detailId ? `/case-study/${detailId}` : '/case-study';
    case 'contact':
      return '/contact';
    case 'privacy-policy':
      return '/privacy-policy';
    case 'terms-of-service':
      return '/terms-of-service';
    case '404':
      return '/404';
    default:
      return '/';
  }
}
