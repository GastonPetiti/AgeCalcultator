import React from 'react'
import Button from './Button'

function Separator() {
  return (
    <div className='flex
    h-20
    w-full
    mb-3
    justify-evenly
    items-center
    mr-0'>
        <div className='w-full h-0.5 bg-smokey-grey '>
        </div>
          <Button/>
    </div>
  )
}

export default Separator;