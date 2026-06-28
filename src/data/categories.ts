import Car from "../images/car.svg";
import Food from "../images/food.svg";
import Health from "../images/health.svg";
import Alco from "../images/alco.svg";
import Game from "../images/game.svg";
import Home from "../images/home.svg";
import Tools from "../images/tools.svg";
import Check from "../images/check.svg";
import Clay from "../images/clay.svg";
import Book from "../images/book.svg";
import Ufo from "../images/ufo.svg";
import Money from "../images/money.svg";
import Add from "../images/add.svg";

interface Categories {
  value: string,
  icon: string,
}

export const exp: Categories[] = [
  {
    value: "Транспорт",
    icon: Car,
  },
  {
    value: "Продукти",
    icon: Food,
  },
  {
    value: "Здоров'я",
    icon: Health,
  },
  {
    value: "Алкоголь",
    icon: Alco,
  },
  {
    value: "Розваги",
    icon: Game,
  },
  {
    value: "Все для дома",
    icon: Home,
  },
  {
    value: "Техніка",
    icon: Tools,
  },
  {
    value: "Комуналка, зв'язок",
    icon: Check,
  },
  {
    value: "Спорт, хобі",
    icon: Clay,
  },
  {
    value: "Навчання",
    icon: Book,
  },
  {
    value: "Інше",
    icon: Ufo,
  },
];

export const inc: Categories[] = [
  {
    value: "ЗП",
    icon: Money,
  },
  {
    value: "Дод. прибуток",
    icon: Add,
  },
];
