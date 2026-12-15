import React from 'react';
import { isValidElement } from 'react';
import { Fragment } from 'react';
import PropTypes from 'prop-types';
import { LinkifyIt } from 'linkify-it';

import HorizontalLine from '../../components/horizontal-line';

import './index.css';
import { isNumber } from '../../util/types';
import { isObject } from '../../util/types';
import { isEmpty } from '../../util/types';
import { isString } from '../../util/types';
import { isArray } from '../../util/types';

// table showing all key/value pairs of an object/item

const Details = ({ data = {} }) => {
  if (!isObject(data) || isEmpty(data))
    return <></>;

  return (
    <>
      {Object.keys(data).map((key, index, array) => (
        <Fragment key={index}>
          <div className='detail_row'>
            <span className='nowrap weight_medium'>{key}</span>
            <span>
              {format(data[key])}
            </span>
          </div>
          {index < array.length - 1 && <HorizontalLine />}
        </Fragment>
      ))}
    </>
  );
};

Details.propTypes = {
  data: PropTypes.any
};

export default Details;

const format = (value) => {
  if (isNumber(value) || isString(value)) {
    value = String(value);
    value = value
      .split('\n')
      .map((line, index) => <div key={index}>{links(line)}</div>);
  } else if (isArray(value))
    value = value.length;
  else if (!isValidElement(value))
    value = '-';

  return value;
};

const linkify = new LinkifyIt();

function links(line) {
  const parts = [];
  let start = 0;
  for (const match of linkify.match(line) || []) {
    if (!/^https?:\/\//i.test(match.url)) continue;
    parts.push(line.slice(start, match.index));
    parts.push(<a key={match.index} href={match.url} rel="noreferrer">{match.text}</a>);
    start = match.lastIndex;
  }
  return [...parts, line.slice(start)];
}
