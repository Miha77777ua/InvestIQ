import { useAuthStore } from "../../../store/useAuthStore";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import style from "./LoginForm.module.scss";

interface FormElements extends HTMLFormControlsCollection {
  email: HTMLInputElement,
  pass: HTMLInputElement,
  log: HTMLButtonElement,
  reg: HTMLButtonElement,
}

export const LoginForm = () => {
  const register = useAuthStore(s => s.register);
  const login = useAuthStore(s => s.login);
  const navigate = useNavigate();

  const handleSubmit = async (ev: React.SubmitEvent) => {
    ev.preventDefault();

    const submitter: string = (ev.nativeEvent.submitter as HTMLButtonElement).name;
    const elements: FormElements = ev.target.elements as FormElements;

    if (submitter === "reg") {
      try {
        await register(elements.email.value, elements.pass.value);
        toast.info("Користувача створено! Тепер Ви можете ввійти в аккаунт");
      } catch {
        toast.error("Користувач з такою адресою вже існує!");
      }
    } else {
      try {
        await login(elements.email.value, elements.pass.value);
        navigate("/");
      } catch {
        toast.error("Неправильні данні!");
      }
    }
  }

  return (
    <form className={style.login__form} onSubmit={handleSubmit}>
      <label htmlFor="email" className={style.login__label}>
        Електронна пошта:
        <input type="email" className={style.login__input} name="email" id="email" placeholder="your@email.com" required />
      </label>

      <label htmlFor="pass" className={style.login__label}>
        Пароль:
        <input type="password" className={style.login__input} name="pass" id="pass" placeholder="Ваш пароль" required />
      </label>

      <div className={style.login__btns}>
        <button className={style.login__logbtn} type="submit" name="log">УВІЙТИ</button>
        <button className={style.login__regbtn} type="submit" name="reg">РЕЄСТРАЦІЯ</button>
      </div>
    </form>
  )
}
