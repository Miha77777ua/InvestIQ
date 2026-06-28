import { useModeStore } from "../../../../store/useModeStore.ts"
import style from "./Switcher.module.scss"

export const Switcher = () => {
  const mode = useModeStore(s => s.mode);
  const changeMode = useModeStore(s => s.changeMode);

  return (
    <div className={style.switcher}>
      <button className={mode === "exp" ? `${style.switcher__btn} ${style.active}` : style.switcher__btn} onClick={() => changeMode("exp")}>ВИТРАТИ</button>
      <button className={mode === "inc" ? `${style.switcher__btn} ${style.active}` : style.switcher__btn} onClick={() => changeMode("inc")}>ДОХОДИ</button>
    </div>
  )
}

