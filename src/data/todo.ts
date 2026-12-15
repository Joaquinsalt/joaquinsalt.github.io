/* Text that starts with TODO hasn't been written yet. It shows as a dashed "To fill in" box. */
export const isTodo = (text?: string) => !!text && /^\s*TODO\b/i.test(text)
export const todoPrompt = (text: string) => text.replace(/^\s*TODO\s*:?\s*/i, '')
