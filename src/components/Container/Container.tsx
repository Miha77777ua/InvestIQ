import type { ReactNode } from "react"
import style from "./Container.module.scss"

interface Props {
  children: ReactNode;
}

export const Container = ({ children }: Props) => {
  return (
    <div className={style.container}>{children}</div>
  )
}

