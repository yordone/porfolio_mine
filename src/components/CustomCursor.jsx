import { useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import './CustomCursor.css';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafId = useRef(null);

  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  const animateRing = useCallback(() => {
    ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.12;
    ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.12;

    if (ringRef.current) {
      ringRef.current.style.left = `${ringPos.current.x}px`;
      ringRef.current.style.top = `${ringPos.current.y}px`;
    }

    rafId.current = requestAnimationFrame(animateRing);
  }, []);

  useEffect(() => {
    // Skip on touch devices or admin pages
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches || isAdmin) {
      return;
    }

    const cursor = cursorRef.current;
    const ring = ringRef.current;

    const onMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    };

    const onMouseEnterRow = () => {
      cursor?.classList.add('hovering');
      ring?.classList.add('hovering');
    };

    const onMouseLeaveRow = () => {
      cursor?.classList.remove('hovering');
      ring?.classList.remove('hovering');
    };

    const onMouseEnterLink = () => {
      cursor?.classList.add('link-hover');
      ring?.classList.add('link-hover');
    };

    const onMouseLeaveLink = () => {
      cursor?.classList.remove('link-hover');
      ring?.classList.remove('link-hover');
    };

    document.addEventListener('mousemove', onMouseMove);

    // Observe DOM for project rows and links
    const attachListeners = () => {
      document.querySelectorAll('.project-row').forEach((row) => {
        row.addEventListener('mouseenter', onMouseEnterRow);
        row.addEventListener('mouseleave', onMouseLeaveRow);
      });
      document.querySelectorAll('a, button, .hero-cta').forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnterLink);
        el.addEventListener('mouseleave', onMouseLeaveLink);
      });
    };

    // Attach after a brief delay so DOM is ready
    const timeout = setTimeout(attachListeners, 100);

    // Start ring animation loop
    rafId.current = requestAnimationFrame(animateRing);

    return () => {
      clearTimeout(timeout);
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId.current);

      document.querySelectorAll('.project-row').forEach((row) => {
        row.removeEventListener('mouseenter', onMouseEnterRow);
        row.removeEventListener('mouseleave', onMouseLeaveRow);
      });
      document.querySelectorAll('a, button, .hero-cta').forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterLink);
        el.removeEventListener('mouseleave', onMouseLeaveLink);
      });
    };
  }, [animateRing]);

  if (isAdmin) return null;

  return (
    <>
      <div className="custom-cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}
