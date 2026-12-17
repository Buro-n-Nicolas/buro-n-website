import {renderToString} from 'react-dom/server';
import {App} from './App';
import type {Route} from './content';
export {metaFor, ROUTES} from './meta';

export function render(route: Route) {
  return renderToString(<App route={route} />);
}
