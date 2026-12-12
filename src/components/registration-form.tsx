"use client";

import { useRef, useState, type FormEvent } from "react";
import { registrationSchema } from "@/lib/registration-schema";
import { Button, Input } from "./controls";
import { CourseSelection } from "./learning-home";
import { ApiError, api, ErrorNotice, str, useLocale } from "./ui";
import { useView } from "./view-state";

type AccountType = "STUDENT" | "TEACHER";
type RegistrationProgress = "new" | "created" | "unconfirmed";
type FieldName = "displayName" | "username" | "password" | "email";
const fieldErrors: Record<FieldName, [string, string]> = {
  displayName: ["Введите имя от 2 до 160 знаков.", "Enter a name of 2 to 160 characters."],
  username: ["Введите 3–64 знака. Подойдут латинские буквы, цифры, точки, подчёркивания и дефисы.", "Enter 3–64 letters (A–Z), digits, dots, underscores or hyphens."],
  password: ["Введите не менее 10 знаков. Максимальная длина — 72 байта. Для некоторых символов предел наступает раньше.", "Use at least 10 characters and no more than 72 bytes. Some characters take up more than one byte."],
  email: ["Введите адрес целиком или оставьте поле пустым.", "Enter a complete email address or leave this blank."],
};

async function postAuth(path: "auth/register" | "auth/login", body: unknown) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    return await api(path, "POST", body, "same-origin", controller.signal);
  } finally {
    clearTimeout(timer);
  }
}

export function RegistrationForm({ origin, initialAccountType, onSignedIn }: {
  origin: { direction?: string | null; courseSlug?: string } | null;
  initialAccountType: AccountType;
  onSignedIn: () => void;
}) {
  const { lang, t } = useLocale();
  const lens = useView();
  const [accountType, setAccountType] = useState(initialAccountType);
  const [progress, setProgress] = useState<RegistrationProgress>("new");
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const [error, setError] = useState<unknown>(null);
  const [invalid, setInvalid] = useState<FieldName[]>([]);
  const continuing = progress !== "new";
  const teacher = accountType === "TEACHER";

  function showFieldErrors(form: HTMLFormElement, fields: FieldName[]) {
    setInvalid(fields);
    const first = form.querySelector<HTMLInputElement>(fields.map(key => `input[name="${key}"]`).join(", "));
    requestAnimationFrame(() => first?.focus());
  }

  async function submit(event: FormEvent<HTMLFormElement>, courseSlugs: string[]) {
    event.preventDefault();
    if (inFlight.current || lens) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const credentials = { username: str(data, "username"), password: str(data, "password") };
    const email = str(data, "email").trim();
    const signup = continuing ? null : registrationSchema.safeParse({
      ...credentials, displayName: str(data, "displayName"), email: email || undefined, accountType, courseSlugs, locale: lang,
    });
    setError(null);
    setInvalid([]);
    if (signup && !signup.success) {
      const fields = Object.keys(fieldErrors).filter(key => signup.error.issues.some(issue => issue.path[0] === key)) as FieldName[];
      if (fields.length) showFieldErrors(form, fields);
      else setError(new ApiError("INVALID_COURSE_SELECTION", 400));
      return;
    }
    if (continuing && !credentials.password) {
      showFieldErrors(form, ["password"]);
      return;
    }

    inFlight.current = true;
    setBusy(true);
    try {
      if (signup?.success) {
        try {
          await postAuth("auth/register", signup.data);
        } catch (cause) {
          // An absent gateway response does not tell us whether the account was inserted.
          if (!(cause instanceof ApiError) || cause.status >= 500 || [408, 499].includes(cause.status)) {
            setProgress("unconfirmed");
            return;
          }
          if (cause.status !== 201) throw cause;
        }
        setProgress("created");
      }
      await postAuth("auth/login", credentials);
      onSignedIn();
      return;
    } catch (cause) {
      setError(cause);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  function fieldProps(key: FieldName) {
    return {
      name: key,
      "aria-invalid": invalid.includes(key) || undefined,
      "aria-describedby": invalid.includes(key) ? "signup-error-" + key : undefined,
      onInput: () => setInvalid(fields => fields.filter(field => field !== key)),
    };
  }
  function fieldError(key: FieldName) {
    if (!invalid.includes(key)) return null;
    return <span className="signup-field-error" id={"signup-error-" + key} role="alert">
      {continuing && key === "password" ? t("Введите пароль.", "Enter your password.") : t(...fieldErrors[key])}
    </span>;
  }
  const failure = error instanceof ApiError ? error.code : "";

  return <>
    <fieldset className="ae-account-type" hidden={continuing} disabled={busy || !!lens}>
      <legend>{t("Тип аккаунта", "Account type")}</legend>
      <div className="row">{(["STUDENT", "TEACHER"] as const).map(role => <label key={role}>
        <Input type="radio" name="accountType" value={role} checked={accountType === role} onChange={() => setAccountType(role)} />
        {role === "STUDENT" ? t("Ученик", "Student") : t("Учитель", "Teacher")}
      </label>)}</div>
      <p className="muted">{teacher
        ? t(
          "Создавайте личные задания, назначайте работы и проверяйте ответы. В базовом аккаунте до 3 активных классов и 100 учеников. Доступ к ИИ выдаётся отдельно.",
          "Create private questions, assign work and mark responses. Basic accounts support up to 3 active classes and 100 students. AI access is granted separately.",
        )
        : t("Решайте задачи и сохраняйте прогресс по курсам.", "Practise and save progress across courses.")}</p>
    </fieldset>
    <CourseSelection key={accountType} origin={origin} teacher={teacher} locked={busy || !!lens} continuing={continuing}>{courseSlugs =>
      <form className="form" noValidate onSubmit={event => void submit(event, courseSlugs)} aria-busy={busy}>
        {progress === "created" && <p className="notice" role="status">{t("Аккаунт создан. Войдите, чтобы продолжить.", "Account created. Sign in to continue.")}</p>}
        {progress === "unconfirmed" && <p className="notice" role="status">{t(
          "Сервер не подтвердил создание аккаунта. Попробуйте войти с указанными данными.",
          "We could not confirm that your account was created. Try signing in with these details.",
        )}</p>}
        <fieldset className="view-form-fields" disabled={busy || !!lens}>
          {!continuing && <label>{t("Имя и фамилия", "Full name")}
            <Input {...fieldProps("displayName")} autoComplete="name" required />
            {fieldError("displayName")}
          </label>}
          <label>{t("Логин", "Login")}
            <Input {...fieldProps("username")} autoComplete="username" autoCapitalize="none" spellCheck={false}
              readOnly={continuing} required aria-describedby={invalid.includes("username") ? "signup-error-username" : continuing ? undefined : "signup-username-help"} />
            {!continuing && !invalid.includes("username") && <span className="muted" id="signup-username-help">
              {t("3–64 знака. Подойдут латинские буквы, цифры, точки, подчёркивания и дефисы.", "Use 3–64 letters (A–Z), digits, dots, underscores or hyphens.")}
            </span>}
            {fieldError("username")}
          </label>
          <label>{t("Пароль", "Password")}
            <Input {...fieldProps("password")} type="password" required autoComplete={continuing ? "current-password" : "new-password"} />
            {!continuing && !invalid.includes("password") && <span className="muted">{t("Не менее 10 знаков.", "Use at least 10 characters.")}</span>}
            {fieldError("password")}
          </label>
          {!continuing && <label>{t("Почта (необязательно)", "Email (optional)")}
            <Input {...fieldProps("email")} type="email" autoComplete="email" />
            {fieldError("email")}
          </label>}
        </fieldset>
        {failure === "ALREADY_EXISTS" ? <p className="notice error" role="alert">{t(
          "Логин или почта уже используются. Войдите, если у вас есть аккаунт, или измените данные.",
          "The login or email is already in use. Sign in if you have an account, or change your details.",
        )}</p> : failure === "INVALID_COURSE_SELECTION" ? <p className="notice error" role="alert">{t(
          "Проверьте список курсов или выберите курсы позже.", "Review the selected courses or choose courses later.",
        )}</p> : failure === "INVALID_ORIGIN" ? <p className="notice error" role="alert">{t(
          "Откройте регистрацию прямо на сайте Arena и повторите попытку.", "Open registration directly on the Arena site and try again.",
        )}</p> : <ErrorNotice error={error} />}
        <Button variant="primary" type="submit" disabled={busy || !!lens}>
          {busy ? t("Подождите…", "Please wait…") : continuing ? t("Войти", "Sign in") : t("Создать аккаунт", "Create account")}
        </Button>
        {progress === "unconfirmed" && failure === "INVALID_CREDENTIALS" && <Button variant="text" type="button" onClick={() => {
          setError(null);
          setProgress("new");
        }}>{t("Вернуться к регистрации", "Return to registration")}</Button>}
      </form>}
    </CourseSelection>
  </>;
}
