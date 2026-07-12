import TRaxRunner from './game/TRaxRunner'
import './App.css'

function App() {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh', 
      width: '100%',
      backgroundColor: '#ffffff'
    }}>
      <TRaxRunner />
    </div>
  )
}

export default App
