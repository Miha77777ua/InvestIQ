import { type ReactNode } from "react"

interface Props {
  children: ReactNode,
  className: string,
}

export const BalanceRow = ({ children, className }: Props) => {
  return (
    <div className={className}>
      {children}
    </div>
  )
}

