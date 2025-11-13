import PaintCanvas from './components/PaintCanvas'
import ToolBar from './components/ToolBar'
import PaintFlowProvider from './contexts/providers/PaintFlowProvider'
import { SceneContextProvider } from './contexts/providers/SceneContextProvider'
import Scene from './scene/Scene'

function App() {
  return (
    <PaintFlowProvider>
      <SceneContextProvider>
        <div className="h-dvh w-dvw bg-pink-600">
          <Scene />
          <PaintCanvas />
          <ToolBar />
        </div>
      </SceneContextProvider>
    </PaintFlowProvider>
  )
}

export default App
