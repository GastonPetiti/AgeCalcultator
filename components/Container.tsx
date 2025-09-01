import Form from '/components/Form.tsx';
import Result from '/components/Result.tsx';
import Separator from '/components/Separator.tsx';

function Container() {
  return (
    <div className='
    h-full
    w-full
    p-5'>
      <Form/>
      <Separator/>
      <Result/>
    </div>
  )
}

export default Container