import { useState } from 'react'
import './App.css'
import GithubChart from './components/GithubChart'

function App() {

  return (
    <>
      <GithubChart username="H0AX3N" token={import.meta.env.VITE_GITHUB_TOKEN} />
    </>
  )
}

export default App
