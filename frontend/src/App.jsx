import './App.css'
import {Routes, Route} from 'react-router-dom'
import { Gerenciamento_tempo } from './home/gerenciamento_tempo'


function App(){
  return(
    <div className='App'>
      <Routes>
        <Route path='/' element={<Gerenciamento_tempo/>}/>
      </Routes>
    </div>
  )
}
export default App
