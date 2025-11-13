import { usePaintFlowContext } from '../contexts/PaintFlowContext'

function ToolBar() {
  const { paintMode } = usePaintFlowContext()
  return <div className="fixed bottom-2 left-2">{paintMode && <p>Paint Mode Enabled</p>}</div>
}

export default ToolBar
