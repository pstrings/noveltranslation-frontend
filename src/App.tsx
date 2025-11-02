import { useEffect, useState } from "react"
import { healthCheck } from "./services/api"

function App() {
  const [apiStatus, setApiStatus] = useState<string>('Checking..')

  useEffect(() => {
    const checkApi = async () => {
      try {
        const { status } = await healthCheck()
        setApiStatus(`API Status: ${status}`)
      } catch (error) {
        setApiStatus('API Status: Cannot connect')
      }
    }
    checkApi()
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <h1 className="text-4xl font-bold">Web Novel Platform</h1>
      <p className="text-green-400">{apiStatus}</p>
    </div>
  )
}

export default App
