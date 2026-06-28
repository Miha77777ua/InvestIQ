import { useEffect, useState } from "react"
import Logo from "../../images/logo.svg"
import Logout from "../../images/logout.svg"
import { useAuthStore } from "../../store/useAuthStore"
import style from "./Header.module.scss"
import { Link } from "react-router-dom"

export const Header = () => {
  const [size, setSize] = useState(screen.width);
  const email = useAuthStore(s => s.email);
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);
  const logout = useAuthStore(s => s.logout);

  useEffect(() => {
    const changeSize = () => setSize(screen.width);

    window.addEventListener("resize", changeSize);

    return () => window.removeEventListener("resize", changeSize);
  });

  return (
    <header className={style.header}>
      <div className={style.header__wrap}>
        <Link to="/" className={style.header__logo}>
          <img src={Logo} className={style.header__icon} />
          <p className={style.header__desc}>INVESTIQ</p>
        </Link>
        {isAuthenticated && <div className={style.header__profile}>
          <div className={style.profile__left}>
            <p className={style.profile__email}>{email}</p>
          </div>
          <div className={style.profile__right}>
            <button className={style.profile__logout} onClick={logout}>
              {size >= 768 && "Вийти" || <img src={Logout} className={style.profile__icon} />}
            </button>
          </div>
        </div>}
      </div>
    </header>
  )
}
