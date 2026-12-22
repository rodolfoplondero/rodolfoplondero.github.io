import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

// False in the prerendered HTML and while hydrating, true right after. Use it
// for anything that depends on the current time, which the build cannot know.
export default function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
