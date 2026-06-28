import React, { useEffect, useState } from "react";
import { useExpenseStore } from "../../../../../store/useExpensesStore";
import { useIncomeStore } from "../../../../../store/useIncomesStore";
import { useModeStore } from "../../../../../store/useModeStore";
import { type ExpenseOut } from "../../../../../types/expenses";
import { type IncomeOut } from "../../../../../types/incomes";
import Delete from "../../../../../images/delete.svg";
import { toast } from "react-toastify";
import style from "./ActionsTable.module.scss";
import { useValStore } from "../../../../../store/useValStore";

interface TransactionItem {
  id: number,
  created_at: string,
  amount: number,
  desc: string,
  category: string,
}

interface MonthlyTotal {
  month: string,
  amount: number,
}

export const ActionsTable = () => {
  const mode = useModeStore(s => s.mode);
  const expenses = useExpenseStore(s => s.expenses);
  const incomes = useIncomeStore(s => s.incomes);
  const deleteExpense = useExpenseStore(s => s.deleteExpense);
  const deleteIncome = useIncomeStore(s => s.deleteIncome);
  const [data, setData] = useState<ExpenseOut[] | IncomeOut[]>([]);
  const [empty, setEmpty] = useState<number>(9);
  const val = useValStore(s => s.val);

  const groupByMonth = (items: TransactionItem[]): MonthlyTotal[] => {
    const grouped = items.reduce<Record<string, MonthlyTotal>>((acc, item) => {
      const date = new Date(item.created_at + "Z");
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

      if (!acc[key]) {
        acc[key] = { month: key, amount: 0 };
      }
      acc[key].amount += item.amount;

      return acc;
    }, {});

    return Object.values(grouped)
      .map((entry) => ({
        ...entry,
        amount: Math.round(entry.amount * 100) / 100,
      }))
      .sort((a, b) => a.month.localeCompare(b.month));
  }

  const fetchData = async () => {
    if (mode === "exp") {
      setData(expenses);
      setEmpty(9 - expenses.length);
    } else {
      setData(incomes);
      setEmpty(9 - incomes.length);
    }
  }

  const handleRemove = async (ev: React.MouseEvent) => {
    if (mode === "exp") {
      await deleteExpense(Number((ev.currentTarget as HTMLButtonElement).parentElement?.parentElement?.dataset.id));
    } else {
      if (Number(val) - Number((ev.currentTarget as HTMLButtonElement).parentElement?.previousElementSibling?.textContent) >= 0) {
        await deleteIncome(Number((ev.currentTarget as HTMLButtonElement).parentElement?.parentElement?.dataset.id));
      } else {
        toast.error("Недостатньо коштів!");
      }
    }
  }

  useEffect(() => {
    fetchData();
  }, [mode, expenses, incomes]);

  return (
    <>
      <div className={style.wrapper}>
        <div className={style.table__wrap}>
          <table className={style.table}>
            <thead>
              <tr className={style.table__head}>
                <th className={style.table__header}>ДАТА</th>
                <th className={style.table__header}>ОПИС</th>
                <th className={style.table__header}>КАТЕГОРІЯ</th>
                <th className={style.table__header}>СУМА</th>
                <th className={style.table__header}></th>
              </tr>
            </thead>
            <tbody>
              {data.map((el, id) => (
                <tr key={id} data-id={el.id}>
                  <td className={style.table__body}>{new Date(el.created_at + "Z").toLocaleDateString()}</td>
                  <td className={style.table__body}>{el.desc}</td>
                  <td className={style.table__body}>{el.category}</td>
                  <td className={mode === "exp" && `${style.table__body} ${style.exp}` || `${style.table__body} ${style.inc}`}>{mode === "exp" && `-${el.amount}` || `+${el.amount}`}</td>
                  <td className={style.table__body}><button className={style.table__remove} onClick={handleRemove}><img src={Delete} /></button></td>
                </tr>
              ))}
              {empty > 0 && Array.from({ length: empty, }, (_, id) => (
                <tr key={id}>
                  <td className={style.table__body}></td>
                  <td className={style.table__body}></td>
                  <td className={style.table__body}></td>
                  <td className={style.table__body}></td>
                  <td className={style.table__body}></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={style.total}>
          <h3 className={style.total__title}>ЗВЕДЕННЯ</h3>
          <ul>
            {groupByMonth(data).map((el, id) => (
              <li key={id} className={style.total__item}>
                <p>{el.month}</p>
                <p>{el.amount}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

