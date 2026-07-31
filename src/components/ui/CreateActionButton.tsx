import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Button } from './Button'

interface CreateActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  icon?: ReactNode
}

export function CreateActionButton({ label, icon, children, ...props }: CreateActionButtonProps) {
  return (
    <Button {...props}>
      {icon}
      {children ?? label}
    </Button>
  )
}

export default CreateActionButton
