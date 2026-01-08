import React from 'react'
import PageTransition from './PageTransition';

function Title({title, text}) {
  return (
    <PageTransition>
    <div className='title'>
      <h1>{title}</h1>
      <p>
        {text}
      </p>
    </div>
    </PageTransition>
  );
}

export default Title