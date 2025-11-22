import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Mycard from './components/Mycard';
import Greeting from './components/Greeting';

function App() {

  const username = "chayma";

  

  return (
    <div className='container'>
      <div className='mcard'>
      <Mycard/>
       <div style={{ textAlign: 'center', padding: '50px' }}>
      <Greeting name={username} />
    </div>
      </div>
      
    </div>
)}

export default App
