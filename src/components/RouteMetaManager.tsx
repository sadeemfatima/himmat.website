import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useHimmat } from '../context/HimmatContext';

export function RouteMetaManager() {
  const { pathname } = useLocation();
  const { getProjectById } = useHimmat();
  const isFirstRender = useRef(true);

  useEffect(() => {
    let title = 'Himmat — Back Student Projects & Startups in Pakistan';

    if (pathname === '/explore') {
      title = 'Explore Projects — Himmat';
    } else if (pathname === '/how-it-works') {
      title = 'How It Works & FAQ — Himmat';
    } else if (pathname === '/start') {
      title = 'Start a Campaign — Himmat';
    } else if (pathname === '/saved') {
      title = 'Saved Campaigns — Himmat';
    } else if (pathname === '/dashboard') {
      title = 'Dashboard — Himmat';
    } else if (pathname === '/profile') {
      title = 'Profile — Himmat';
    } else if (pathname === '/login') {
      title = 'Log In — Himmat';
    } else if (pathname === '/signup') {
      title = 'Create Account — Himmat';
    } else if (pathname === '/donate') {
      title = 'Back a Project — Himmat';
    } else if (pathname.startsWith('/projects/')) {
      const segments = pathname.split('/').filter(Boolean);
      const projectId = segments[1];
      const project = projectId ? getProjectById(projectId) : undefined;
      if (segments[2] === 'donate') {
        title = project
          ? `Donate to ${project.title.split(':')[0]} — Himmat`
          : 'Back a Project — Himmat';
      } else {
        title = project ? `${project.title} — Himmat` : 'Campaign Details — Himmat';
      }
    } else if (pathname.startsWith('/thank-you/')) {
      const receipt = pathname.split('/')[2];
      title = receipt
        ? `Thank You · Receipt ${receipt} — Himmat`
        : 'Thank You — Himmat';
    }

    document.title = title;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });

    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.focus({ preventScroll: true });
    }
  }, [pathname, getProjectById]);

  return null;
}
