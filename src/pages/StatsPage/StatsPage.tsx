import { useEffect } from "react"
import { useAuthStore } from "../../store/useAuthStore";
import { useExpenseStore } from "../../store/useExpensesStore";
import { useIncomeStore } from "../../store/useIncomesStore";
import { Container } from "../../components/Container/Container";
import { BalanceRow } from "../../components/Main/Balance/BalanceRow/BalanceRow";
import { BalanceForm } from "../../components/Main/Balance/BalanceForm/BalanceForm";
import { Navigator } from "../../components/Main/Navigator/Navigator";
import { MonthSwitcher } from "../../components/Stats/MonthSwitcher/MonthSwitcher";
import Arrow from "../../images/arrow.svg";
import style from "./StatsPage.module.scss";
import { Overall } from "../../components/Stats/Overall/Overall";
import { Types } from "../../components/Stats/Types/Types";
import { useMonthsStore } from "../../store/useMonthsStore";

interface TransactionItem {
  id: number,
  created_at: string,
  amount: number,
  desc: string,
  category: string,
}

interface MonthlyTotal {
  month: string, amount: number,
}

export const StatsPage = () => {
  const fetchIncomes = useIncomeStore(s => s.fetchIncomes);
  const fetchExpenses = useExpenseStore(s => s.fetchExpenses);
  const getBalance = useAuthStore(s => s.getBalance);
  const getEmail = useAuthStore(s => s.getEmail);
  const setExpMonths = useMonthsStore(s => s.setExpMonths);
  const setIncMonths = useMonthsStore(s => s.setIncMonths);
  const expenses = useExpenseStore(s => s.expenses);
  const incomes = useIncomeStore(s => s.incomes);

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

  const fetchAll = async () => {
    await getBalance();
    await fetchIncomes();
    await fetchExpenses();
    await getEmail();
  }

  useEffect(() => {
    fetchAll();
  }, [])

  useEffect(() => {
    setExpMonths(groupByMonth(expenses));
    setIncMonths(groupByMonth(incomes));
  }, [expenses, incomes])

  return (
    <section>
      <Container>
        <BalanceRow className={style.balance__row}>
          <Navigator text="Повернутися на головну" route="/" icon={<img src={Arrow} />} />
          <BalanceForm mode="stats" />
          <MonthSwitcher />
        </BalanceRow>
        <Overall />
        <Types />
      </Container>
    </section>
  )
}

