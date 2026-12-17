import {hydrateRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@fontsource-variable/geologica';
import './styles/site.css';
import {App} from './App';
import type {Route} from './content';

const root = document.getElementById('root')!;
hydrateRoot(root, <App route={(root.dataset.route || '/') as Route} />);
