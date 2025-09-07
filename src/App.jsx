import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export function Button({oneClick}){
return(
  <button onClick={oneClick}>Click</button>
)


}


    

function App() {
function sayhello(){
  alert("hello !")
}
  return (
     <>
     
       <Button oneClick={sayhello} />
    </>
  )
}

export default App
