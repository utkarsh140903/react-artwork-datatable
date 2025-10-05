import { Suspense, lazy } from 'react'
const ArtworkDataTable = lazy(() => import('./components/ArtworkDataTable'))

import 'primereact/resources/themes/lara-light-indigo/theme.css'
import 'primereact/resources/primereact.min.css'
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'
import './App.css'

function App() {
  return (
    <div className="App">
      <Suspense fallback={<div style={{ padding: 24 }}>Loading...</div>}>
        <ArtworkDataTable />
      </Suspense>
    </div>
  )
}

export default App
