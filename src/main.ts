import { inject } from '@vercel/analytics';
import './tokens/index.css';
import './styles.css';
import { createEditor } from './draw/editor';
import { mountGrid } from './draw/grid';
import { loadPersistedSettings } from './state/settings';
import { loadPersistedProject } from './state/storage';
import { mountDock } from './ui/dock';
import { mountExport } from './ui/export';
import { mountLiveFont } from './ui/live-font';
import { mountShell } from './ui/shell';
import { mountShortcuts } from './ui/shortcuts';
import { mountTester } from './ui/tester';
import { mountTheme } from './ui/theme';

const root = document.querySelector<HTMLElement>('#app');
if (!root) throw new Error('Missing #app element');

const project = loadPersistedProject();
const settings = loadPersistedSettings();
mountTheme(settings);
const main = mountShell(root, settings, project);
const liveFont = mountLiveFont(project);
mountGrid(main, project, settings, 1, createEditor(project));
const tester = mountTester(main, 2, project, liveFont);
mountExport(main, project, 3);
mountDock(root, project, tester);
mountShortcuts(project);

// Cookie-free page views. Only reports on the deployed site, never during development.
inject({ mode: import.meta.env.PROD ? 'production' : 'development', debug: false });
