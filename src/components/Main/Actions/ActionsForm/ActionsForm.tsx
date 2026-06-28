import React, { useEffect, useState } from "react"
import Calendar from "../../../../images/calendar.svg"
import { exp, inc } from "../../../../data/categories"
import style from "./ActionsForm.module.scss"
import { useModeStore } from "../../../../store/useModeStore"
import { toast } from "react-toastify"
import { useExpenseStore } from "../../../../store/useExpensesStore"
import { useIncomeStore } from "../../../../store/useIncomesStore"
import { useValStore } from "../../../../store/useValStore"

interface FormElements extends HTMLFormControlsCollection {
  desc: HTMLInputElement,
  category: HTMLSelectElement,
  amount: HTMLInputElement,
  submit: HTMLButtonElement,
  clear: HTMLButtonElement,
}

export const ActionsForm = () => {
  const mode = useModeStore(s => s.mode);
  const addExpense = useExpenseStore(s => s.addExpense);
  const addIncome = useIncomeStore(s => s.addIncome);
  const [date, setDate] = useState<string>();
  const categories = mode === "exp" && exp || inc;
  const val = useValStore(s => s.val);
  const setVal = useValStore(s => s.setVal);

  const handleClear = (ev: React.MouseEvent) => {
    ((ev.target as HTMLButtonElement).parentElement?.previousElementSibling as HTMLInputElement).value = "";
    ((ev.target as HTMLButtonElement).parentElement?.parentElement?.firstElementChild as HTMLInputElement).value = "";
    ((ev.target as HTMLButtonElement).parentElement?.parentElement?.firstElementChild?.nextElementSibling as HTMLSelectElement).value = "0";
  }

  const handleSubmit = async (ev: React.SubmitEvent) => {
    ev.preventDefault();
    const elements = ev.target.elements as FormElements;

    if (mode === "exp") {
      if (Number(val) - Number(elements.amount.value) >= 0) {
        await addExpense(Number(elements.amount.value), elements.category.options[elements.category.selectedIndex].textContent, elements.desc.value);
        toast.success("Витрату успішно додано!")

        setVal(String(Number(val) - Number(elements.amount.value)));
      } else {
        toast.error("Недостатньо коштів!");
      }
    } else {
      await addIncome(Number(elements.amount.value), elements.category.options[elements.category.selectedIndex].textContent, elements.desc.value);
      toast.success("Дохід успішно додано!")

      setVal(String(Number(val) + Number(elements.amount.value)));
    }
  }

  useEffect(() => {
    const now = new Date();
    setDate(now.toLocaleDateString());
  }, []);

  return (
    <div className={style.actions__top}>
      <div className={style.actions__date}>
        <img src={Calendar} className={style.actions__icon} />
        <p className={style["actions__desc-date"]}>
          {date}
        </p>
      </div>
      <form className={style.actions__form} onSubmit={handleSubmit}>
        <input type="text" className={style.actions__input} name="desc" id={style.desc} maxLength={15} placeholder="Опис товару" required />
        <select className={style.actions__select} name="category" id="category" required>
          {categories.map((el, id) => (
            <option value={id} key={id}>{el.value}</option>
          ))}
        </select>
        <input type="number" min={1} step="0.01" className={style.actions__input} name="amount" id={style.amount} placeholder="0.00" required />
        <div className={style.actions__buttons}>
          <button type="submit" className={style.actions__btn} name="submit" id={style.submit}>ВВЕСТИ</button>
          <button type="button" className={style.actions__btn} name="clear" id={style.clear} onClick={handleClear}>ОЧИСТИТИ</button>
        </div>
      </form>
    </div>
  )
}

