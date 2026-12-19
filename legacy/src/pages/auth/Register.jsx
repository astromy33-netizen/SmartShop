import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { registerUser } from "../../features/auth/authSlice";
import { pushToast } from "../../features/toast/toastSlice";

const Register = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const status = useAppSelector((state) => state.auth.status);
  const error = useAppSelector((state) => state.auth.error);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    avatar: "",
  });

  const submit = async (event) => {
    event.preventDefault();
    const result = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(result)) {
      dispatch(pushToast({ message: t("toast.accountCreated") }));
      navigate("/");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-12 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(251,146,60,0.18),_transparent_55%),linear-gradient(135deg,_#0b0f19,_#111827)]">
      <div className="w-full max-w-md rounded-[28px] border border-white/15 bg-white/10 p-8 shadow-[0_30px_70px_rgba(15,23,42,0.45)] backdrop-blur-xl">
        <form onSubmit={submit} className="space-y-4 text-white">
          <h1 className="text-center font-display text-3xl">
            {t("pages.register")}
          </h1>
          <div className="space-y-3">
            <label className="relative block">
              <span className="sr-only">{t("auth.name")}</span>
              <input
                className="w-full rounded-full border border-white/20 bg-white/20 px-4 py-3 text-sm text-white placeholder-white/70 outline-none transition focus:border-white/60"
                placeholder={t("auth.name")}
                value={form.name}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name: event.target.value }))
                }
              />
            </label>
            <label className="relative block">
              <span className="sr-only">{t("auth.email")}</span>
              <input
                type="email"
                className="w-full rounded-full border border-white/20 bg-white/20 px-4 py-3 text-sm text-white placeholder-white/70 outline-none transition focus:border-white/60"
                placeholder={t("auth.email")}
                value={form.email}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, email: event.target.value }))
                }
              />
            </label>
            <label className="relative block">
              <span className="sr-only">{t("auth.password")}</span>
              <input
                type="password"
                className="w-full rounded-full border border-white/20 bg-white/20 px-4 py-3 text-sm text-white placeholder-white/70 outline-none transition focus:border-white/60"
                placeholder={t("auth.password")}
                value={form.password}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, password: event.target.value }))
                }
              />
            </label>
            <label className="relative block">
              <span className="sr-only">{t("auth.avatar")}</span>
              <input
                className="w-full rounded-full border border-white/20 bg-white/20 px-4 py-3 text-sm text-white placeholder-white/70 outline-none transition focus:border-white/60"
                placeholder={t("auth.avatar")}
                value={form.avatar}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, avatar: event.target.value }))
                }
              />
            </label>
          </div>
          {error && (
            <p className="text-sm text-amber-200">{t(`errors.${error}`)}</p>
          )}
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-full bg-white py-3 text-sm font-semibold uppercase tracking-[0.18em] transition hover:translate-y-[-1px] hover:shadow-lg"
            style={{ color: "#0f172a" }}
          >
            <span className="text-slate-900">
              {status === "loading"
                ? t("labels.processing", { defaultValue: "Processing..." })
                : t("pages.register", { defaultValue: "Register" })}
            </span>
          </button>
          <p className="text-center text-xs text-white/70">
            {t("auth.haveAccount")}{" "}
            <Link to="/auth/login" className="text-white underline">
              {t("pages.login")}
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Register;
