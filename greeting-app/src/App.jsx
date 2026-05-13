import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');

  const greetings = ['Hello', 'Hi', 'Hey', 'Howdy', 'Greetings', 'Salutations', 'What is up'];

  const handleClick = () => {
    if (name.trim()) {
      const random = greetings[Math.floor(Math.random() * greetings.length)];
      setGreeting(`${random}, ${name.trim()}!`);
    }
    else {
      setGreeting('Please enter your name.');
    }
  }

  const handleClear = () => {
    setGreeting('');
    setName('');
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-900 px-4'>
      <div className='bg-gray-800 shadow-lg rounded-xl p-8 max-w-md w-full text-center'>
        <h1 className='text-2xl font-bold mb-4 text-white'>Greeting App</h1>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className='bg-gray-700 border border-gray-600 rounded-md p-2 w-full mb-4 text-center text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <button
          onClick={handleClick}
          className='bg-blue-500 text-white mx-3 px-4 py-2 rounded-md hover:bg-blue-400 transition'
        >
          Greet Me
        </button>
        <button
          onClick={handleClear}
          className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-400 transition'
        >
          Clear
        </button>
        {greeting && (
          <p className='mt-6 text-lg font-medium text-gray-300'>{greeting}</p>
        )}
      </div>
    </div>
  )
}

export default App
