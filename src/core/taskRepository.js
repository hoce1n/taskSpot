// MOCK: simulate a slow server. not a real netwrok service.
// Later, replace the internals with fetch() and nothing else changes.
import { loadTasks } from "./storage.js"

const DELAY_MS = 800

export function listTaks() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                resolve(loadTasks())
            } catch (error) {
                reject(error)
            }
        }, DELAY_MS)
    })
}
