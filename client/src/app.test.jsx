import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { HashRouter as Router } from 'react-router-dom';
import { App } from './app';
import { store } from './services/store';

test('renders the navigation and the home page', () => {
  window.scrollTo = () => {};

  const { container, getByText } = render(
    <Provider store={store}>
      <Router>
        <App />
      </Router>
    </Provider>
  );

  const links = Array.from(container.querySelectorAll('a.nav-link'));
  expect(links.map(link => link.textContent)).toEqual(['Home', 'SparrpowR', 'Citations', 'About']);
  expect(getByText('Run Calculation')).toHaveAttribute('href', '#/sparrpowR');
});
