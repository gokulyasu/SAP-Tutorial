import { useState, useCallback } from 'react'

export function useMarkRead(moduleId) {
  const storageKey = `sap-tutorial-read-${moduleId}`

  const load = () => {
    try { return JSON.parse(localStorage.getItem(storageKey) || '{}') }
    catch { return {} }
  }

  const [readMap, setReadMap] = useState(load)

  const markRead = useCallback((chapterId) => {
    setReadMap(prev => {
      const next = { ...prev, [chapterId]: true }
      localStorage.setItem(storageKey, JSON.stringify(next))
      return next
    })
  }, [storageKey])

  const getMarkReadProps = useCallback((chapterId) => ({
    markedRead: !!readMap[chapterId],
    onMarkRead: () => markRead(chapterId),
  }), [readMap, markRead])

  return { readMap, markRead, getMarkReadProps }
}
