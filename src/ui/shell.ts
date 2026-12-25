import { CHARSET } from '../glyphs/charset';
import type { Project } from '../state/project';
import type { Settings } from '../state/settings';
import { el } from './dom';
import { themeToggle } from './theme';

/** How far along the alphabet is, as a hairline that fills up next to the count. */
function progressMark(project: Project): HTMLElement {
  const fill = el('span', { class: 'page__track-fill' });
  const count = el('span');
  const update = (): void => {
    const drawn = project.drawnCount();
    fill.style.width = `${(drawn / CHARSET.length) * 100}%`;
    count.textContent = `${drawn} / ${CHARSET.length}`;
  };
  project.subscribe(update);
  update();
  return el('span', { class: 'page__meta' }, [el('span', { class: 'page__track', 'aria-hidden': 'true' }, [fill]), count]);
}

/** Page frame: header with the way back to the portfolio, the progress and the theme switch, main area, footer. */
export function mountShell(root: HTMLElement, settings: Settings, project: Project): HTMLElement {
  const main = el('main', { class: 'page__main' });
  root.append(
    el('header', { class: 'page__header' }, [
      el('div', { class: 'page__bar' }, [
        el('a', { class: 'page__home', href: 'https://flynndiener.ch' }, ['flynndiener.ch']),
        progressMark(project),
        themeToggle(settings),
      ]),
      el('h1', { class: 'wordmark' }, ['glyph']),
      el('p', { class: 'page__intro' }, [
        'Draw your alphabet, one letter per cell, and get a font you can install and type with.',
      ]),
    ]),
    main,
    el('footer', { class: 'page__footer' }, [
      el('a', { href: 'https://github.com/fly-die/glyph' }, ['Source on GitHub']),
    ]),
  );
  return main;
}
