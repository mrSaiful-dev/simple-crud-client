
import './App.css'
import Users from './components/Users/Users'


const usersPromise = fetch('http://localhost:3000/users').then(res => res.json());

function App() {
  
  return (
    <div>


      <h1>simple crud operation</h1>
      <Users usersPromise={usersPromise}></Users>
    </div>
  )
}

export default App
