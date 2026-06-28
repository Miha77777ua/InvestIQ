import { type ReactElement } from "react"
import { useNavigate } from "react-router-dom"
import style from "./Navigator.module.scss"

interface Props {
  text: string,
  route: string,
  icon: ReactElement,
}

export const Navigator = ({ text, route, icon }: Props) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(route);
  }

  return (
    <button className={style.navigator} onClick={handleNavigate}>
      {icon}
      <p className={style.navigator__text}>{text}</p>
    </button>
  )
}

