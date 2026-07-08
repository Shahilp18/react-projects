import './App.css'
import UserContextProvider from './context/UserContextProvider'
import Login from './components/Login'
import Profile from './components/Profile'

function App() {

  return (
    <div>
      <UserContextProvider>
        <h1>React API</h1>
        <Login/>
        <Profile/>
      </UserContextProvider>
    </div>
  )
}

export default App
