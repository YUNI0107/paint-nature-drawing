import { useState } from 'react'

// grass / water / bushes

const useBrush = () => {
  const [brushMode, setBrushMode] = useState<'green' | 'red' | 'blue'>('green')

  return { brushMode, setBrushMode }
}

export default useBrush
