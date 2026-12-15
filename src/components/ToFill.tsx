import { isTodo, todoPrompt } from '../data/todo.ts'

/* Shows text, or a dashed "To fill in" box if the text starts with TODO. */
export default function ToFill({ text, as = 'p', className = '' }: { text: string; as?: 'p' | 'span'; className?: string }) {
  if (isTodo(text)) {
    return (
      <span className="to-fill" role="note">
        <span className="label small-label">To fill in</span>
        <span>{todoPrompt(text)}</span>
      </span>
    )
  }
  const Tag = as
  return <Tag className={className}>{text}</Tag>
}
