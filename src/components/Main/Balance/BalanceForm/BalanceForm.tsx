import React, { useEffect } from "react";
import { useAuthStore } from "../../../../store/useAuthStore"
import style from "./BalanceForm.module.scss"
import { toast } from "react-toastify";
import { useExpenseStore } from "../../../../store/useExpensesStore";
import { useIncomeStore } from "../../../../store/useIncomesStore";
import { useValStore } from "../../../../store/useValStore";

interface FormElements extends HTMLFormControlsCollection {
  balance: HTMLInputElement,
  submit: HTMLButtonElement,
}

interface Props {
  mode?: string,
}

export const BalanceForm = ({ mode }: Props) => {
  const changeBalance = useAuthStore(s => s.changeBalance);
  const incomes = useIncomeStore(s => s.incomes);
  const expenses = useExpenseStore(s => s.expenses);
  const balance = useAuthStore(s => s.balance);
  const val = useValStore(s => s.val);
  const setVal = useValStore(s => s.setVal);

  const changeVal = (ev: React.ChangeEvent) => {
    setVal((ev.target as HTMLInputElement).value);
  }

  const fetchBalance = () => {
    const expensesCount = expenses.reduce((acc, el) => acc + el.amount, 0);
    const incomesCount = incomes.reduce((acc, el) => acc + el.amount, 0);

    const bal = balance + incomesCount - expensesCount;

    setVal(bal.toString());
  }

  const fetchSubmit = async (ev: React.SubmitEvent) => {
    ev.preventDefault();
    const elements = ev.target.elements as FormElements;

    const expensesCount = expenses.reduce((acc, el) => acc + el.amount, 0);
    const incomesCount = incomes.reduce((acc, el) => acc + el.amount, 0);

    const bal = Number(elements.balance.value) + incomesCount - expensesCount;

    if (bal >= 0) {
      await changeBalance(Number(elements.balance.value));
      setVal(String(bal));
      toast.success("Баланс змінено успішно!")
    } else {
      toast.error("Недостатньо коштів!");
    }
  }

  useEffect(() => {
    fetchBalance();
  }, [expenses, incomes, balance]);

  return (
    <form className={style.balance__form} onSubmit={fetchSubmit}>
      <label htmlFor="balance" className={style.balance__label}>Баланс: </label>
      <div className={style.balance__actions}>
        <input type="number" step="0.01" name="balance" className={style.balance__input} id="balance" min={0} placeholder="00.00" value={val} onChange={changeVal} />
        <button type="submit" name="submit" style={mode === "stats" && { display: "none" } || {}} className={style.balance__submit}>ПІДТВЕРДИТИ</button>
      </div>
    </form>
  )
}

