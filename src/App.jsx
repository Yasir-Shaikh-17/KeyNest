import './App.css'
import Navbar from './components/Navbar'
import Manager from './components/Manager'

function App() {

  return (
    <>
    <Navbar/>
    <div className='bg-blue-950 md:container mx-auto md:rounded-2xl'>
    <Manager/>
    </div>
    </>
  )
}

export default App
