import { useState } from 'react'

function App(){
  const [time_,setTime_] = useState('Avaí')
  let time = 'Avaí'

 function mudarTime () {
  setTime_('flamengo')
  time = 'flamengo'
  alert(time)
 }
 
 
  return (
    <div>
    <h1> Meu time é: {time_}</h1>
    <botton onClick={mudarTime}>trocar de time</botton>
    </div>
  )
}

export default App;