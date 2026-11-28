/*
 * Bus d'événements de la mascotte : les sections signalent ce qui se passe
 * (ex. message envoyé) sans dépendre du composant, chargé en différé.
 */
const bus = new EventTarget()

export type FrogEvent = 'cheer'

export const emitFrog = (type: FrogEvent) => bus.dispatchEvent(new Event(type))

export function onFrog(type: FrogEvent, handler: () => void): () => void {
  bus.addEventListener(type, handler)
  return () => bus.removeEventListener(type, handler)
}
