import Left from "../../../images/left.svg";
import Right from "../../../images/right.svg";
import { useModeStore } from "../../../store/useModeStore";
import style from "./Types.module.scss";
import { exp, inc } from "../../../data/categories.ts";
import { useExpenseStore } from "../../../store/useExpensesStore";
import { useIncomeStore } from "../../../store/useIncomesStore";
import { type ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

export const Types = () => {
  const expenses = useExpenseStore(s => s.expenses);
  const incomes = useIncomeStore(s => s.incomes);
  const mode = useModeStore(s => s.mode);
  const changeMode = useModeStore(s => s.changeMode);

  const options: ApexOptions = {
    chart: { id: "basic-bar", toolbar: { show: false } },
    xaxis: {
      categories: mode === "exp" && expenses.map(el => el.desc) || incomes.map(el => el.desc),
    },
    colors: ["#f5811f"],
    plotOptions: {
      bar: { borderRadius: 4, columnWidth: "60%" }
    },
    states: {
      hover: {
        filter: { type: 'none' } // no darken/lighten on hover
      },
      active: {
        filter: { type: 'none' } // no highlight when "clicked"/selected
      }
    },
    responsive: [
      {
        breakpoint: 768,
        options: {
          plotOptions: {
            bar: {
              horizontal: true,
              borderRadius: 4,
              barHeight: "60%" // controls thickness in horizontal mode, not columnWidth
            }
          },
          chart: {
            height: 350 // give it more room since bars stack vertically now
          }
        }
      }
    ]
  };

  const series: ApexOptions["series"] = [
    { name: "data", data: mode === "exp" && expenses.map(el => el.amount) || incomes.map(el => el.amount) },
  ];

  const handleChange = () => {
    if (mode === "exp") {
      changeMode("inc");
    } else {
      changeMode("exp");
    }
  }

  return (
    <>
      <div className={style.types}>
        <div className={style.types__switcher}>
          <button className={style.types__btn} onClick={handleChange}>
            <img src={Left} />
          </button>
          <p className={style.types__title}>{mode === "exp" && "ВИТРАТИ" || "ДОХОДИ"}</p>
          <button className={style.types__btn} onClick={handleChange}>
            <img src={Right} />
          </button>
        </div>
        <ul className={style.types__list}>
          {mode === "exp" && exp.map((el, id) => (
            <li key={id} className={style.types__item}>
              <button className={style.types__submit}>
                <p className={style.types__total}>
                  {expenses.filter(q => q.category === el.value).reduce((acc, el) => acc + el.amount, 0)}
                </p>
                <img src={el.icon} />
                <p className={style.types__category}>{el.value}</p>
              </button>
            </li>
          )) || inc.map((el, id) => (
            <li key={id} className={style.types__item}>
              <button className={style.types__submit}>
                <p className={style.types__total}>
                  {incomes.filter(q => q.category === el.value).reduce((acc, el) => acc + el.amount, 0)}
                </p>
                <img src={el.icon} />
                <p className={style.types__category}>{el.value}</p>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className={style.graph}>
        <Chart
          options={options}
          series={series}
          type="bar"
          height={300}
        />
      </div>
    </>
  )
}

