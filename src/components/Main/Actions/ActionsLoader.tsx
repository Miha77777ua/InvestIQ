import { ActionsNormal } from "./Normal/ActionsNormal"
import { ActionsMobile } from "./Mobile/ActionsMobile"
import { Switcher } from "./Switcher/Switcher"
import style from "./ActionsLoader.module.scss"

interface Props {
  device: "mob" | "norm",
}

export const ActionsLoader = ({ device }: Props) => {
  return (
    <div className={style.actions__wrap}>
      <Switcher />
      <div className={style.actions}>
        {device === "norm" ? <ActionsNormal /> : <ActionsMobile />}
      </div>
    </div>
  )
}

