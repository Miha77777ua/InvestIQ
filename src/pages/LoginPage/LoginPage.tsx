import style from "./LoginPage.module.scss"
import { LoginForm } from "../../components/Login/LoginForm/LoginForm"

export const LoginPage = () => {
  return (
    <div className={style.login}>
      <div className={style.login__title}>
        <h1 className={style.login__name}>InvestIQ</h1>
        <p className={style.login__desc}>SMART FINANCE</p>
      </div>
      <LoginForm />
    </div>
  )
}

