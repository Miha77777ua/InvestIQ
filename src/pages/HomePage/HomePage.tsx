import { Container } from "../../components/Container/Container"
import { BalanceRow } from "../../components/Main/Balance/BalanceRow/BalanceRow"
import { BalanceForm } from "../../components/Main/Balance/BalanceForm/BalanceForm"
import { Navigator } from "../../components/Main/Navigator/Navigator"
import Charts from "../../images/charts.svg"
import style from "./HomePage.module.scss"
import { useEffect, useState } from "react"
import { useAuthStore } from "../../store/useAuthStore"
import { ActionsLoader } from "../../components/Main/Actions/ActionsLoader"
import { useIncomeStore } from "../../store/useIncomesStore"
import { useExpenseStore } from "../../store/useExpensesStore"
import { toast } from "react-toastify"

export const HomePage = () => {
  const fetchIncomes = useIncomeStore(s => s.fetchIncomes);
  const fetchExpenses = useExpenseStore(s => s.fetchExpenses);
  const getBalance = useAuthStore(s => s.getBalance);
  const getEmail = useAuthStore(s => s.getEmail);
  const [size, setSize] = useState(screen.width);

  const fetchAll = async () => {
    await getBalance();
    await fetchExpenses();
    await fetchIncomes();
    await getEmail();
  }

  useEffect(() => {
    fetchAll();
    toast.info("Для початку роботи введіть баланс, якщо він не створений :)", { toastId: "welocme" });

    const changeSize = () => setSize(screen.width);

    window.addEventListener("resize", changeSize);

    return () => window.removeEventListener("resize", changeSize);
  }, []);

  return (
    <section>
      <Container>
        <BalanceRow className={style.balance__row}>
          <div className={style.balance__right}>
            <BalanceForm />
            <Navigator text="Перейти до розрахунків" route="/stats" icon={<img src={Charts} />} />
          </div>
        </BalanceRow>
        <ActionsLoader device={size >= 768 && "norm" || "mob"} />
      </Container>
    </section>
  )
}
