import { useMonthsStore } from "../../../store/useMonthsStore";
import { useModeStore } from "../../../store/useModeStore";
import style from "./MonthSwitcher.module.scss"

export const MonthSwitcher = () => {
  const expMonths = useMonthsStore(s => s.expMonths);
  const incMonths = useMonthsStore(s => s.incMonths);
  const currentExpMonth = useMonthsStore(s => s.currentExpMonth);
  const currentIncMonth = useMonthsStore(s => s.currentIncMonth);
  const setCurrentExpMonth = useMonthsStore(s => s.setCurrentExpMonth);
  const setCurrentIncMonth = useMonthsStore(s => s.setCurrentIncMonth);
  const mode = useModeStore(s => s.mode);

  const handleChange = (ev: React.ChangeEvent) => {
    if (mode === "exp") {
      setCurrentExpMonth(Number((ev.target as HTMLSelectElement).value));
    } else {
      setCurrentIncMonth(Number((ev.target as HTMLSelectElement).value));
    }
  }

  return (
    <div className={style.month}>
      <p className={style.month__desc}>Поточний період</p>
      {mode === "exp" && (expMonths[0] && <select onChange={handleChange} className={style.month__select} defaultValue={currentExpMonth}>
        {expMonths[0] && expMonths.map((el, id) => (
          <option value={id} key={id}>{el.month}</option>
        ))}
      </select> || "Немає витрат") || (incMonths[0] && <select onChange={handleChange} className={style.month__select} defaultValue={currentIncMonth}>
        {incMonths.map((el, id) => (
          <option value={id} key={id}>{el.month}</option>
        ))}
      </select> || "Немає доходів")}
    </div>
  )
}

