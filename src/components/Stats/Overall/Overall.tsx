import { useMonthsStore } from "../../../store/useMonthsStore"
import style from "./Overall.module.scss"

export const Overall = () => {
  const expMonths = useMonthsStore(s => s.expMonths);
  const currentExpMonth = useMonthsStore(s => s.currentExpMonth);
  const incMonths = useMonthsStore(s => s.incMonths);
  const currentIncMonth = useMonthsStore(s => s.currentIncMonth);

  return (
    <>
      {expMonths[0] && <div className={style.overall}>
        <p className={style.overall__data}>Витрати: <span className={style.overall__exp}>-{expMonths[currentExpMonth].amount}</span></p>
        <p className={style.overall__data}>Доходи: <span className={style.overall__inc}>+{incMonths[currentIncMonth].amount}</span></p>
      </div>}
    </>
  )
}

