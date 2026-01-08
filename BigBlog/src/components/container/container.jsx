import React from 'react'

//container accepts property as  a children
//only styling properties are defined

function container({children}) {
  return <div className='w-full max-w-7xl mx-auto px-4'>{children}</div>;
  
}

export default container