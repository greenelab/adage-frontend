import React from 'react';
import { render } from '@testing-library/react';

import Details from './';

test('details component', () => {
  // render
  const { container } = render(
    <Details
      data={{
        id: 42,
        description: 'hello adage',
        invalid: NaN,
        array: [42, 42, 42, 42, 42]
      }}
    />
  );
  const element = container;

  // basic;
  expect(element).toBeInTheDocument();
  expect(element).toHaveTextContent('42');
  expect(element).toHaveTextContent('hello adage');
  expect(element).toHaveTextContent('-');
  expect(element).toHaveTextContent('5');
});

test('details link only to web addresses and omit the referring page', () => {
  const { container } = render(
    <Details data={{ message: 'https://example.org/reference and test@example.org' }} />
  );
  const links = container.querySelectorAll('a');
  expect(links).toHaveLength(1);
  expect(links[0]).toHaveAttribute('href', 'https://example.org/reference');
  expect(links[0]).toHaveAttribute('rel', 'noreferrer');
});
