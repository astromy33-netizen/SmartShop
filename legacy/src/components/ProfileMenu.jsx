import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  LogOut,
  Settings,
  ShoppingBag,
  User,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAppDispatch } from "../app/hooks";
import { logout } from "../features/auth/authSlice";

const safeParse = (value) => {
  try {
    return value ? JSON.parse(value) : null;
  } catch (error) {
    return null;
  }
};

const ProfileMenu = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  const storedUser = useMemo(() => {
    return (
      safeParse(localStorage.getItem("user")) ||
      safeParse(localStorage.getItem("smartstore_user"))
    );
  }, []);

  const name = storedUser?.name || t("profileMenu.guest");
  const avatarUrl = storedUser?.avatarUrl || storedUser?.avatar || "";
  const initials = name?.trim()?.[0]?.toUpperCase() || "G";

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const onLogout = () => {
    localStorage.removeItem("user");
    dispatch(logout());
    navigate("/auth/login");
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-white shadow-md transition hover:bg-black/30 hover:shadow-lg active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/70 dark:bg-white/10 dark:hover:bg-white/20"
        onClick={() => setOpen((prev) => !prev)}
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={name}
            className="h-9 w-9 rounded-full border border-white/20 object-cover shadow"
          />
        ) : (
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-gradient-to-br from-sky-500/60 to-indigo-500/60 text-sm font-semibold shadow">
            {initials}
          </span>
        )}
        <span className="max-w-[120px] truncate">{name}</span>
        <ChevronDown className="h-4 w-4 opacity-70 transition group-hover:opacity-100" />
      </button>

      {open && (
        <div className="absolute right-0 top-[calc(100%+10px)] w-52 rounded-2xl border border-white/10 bg-[#0f172a]/95 p-2 text-sm text-white shadow-[0_18px_40px_rgba(15,23,42,0.4)] backdrop-blur">
          <Link
            to="/profile"
            className="flex items-center gap-2 rounded-xl px-3 py-2 transition hover:bg-white/10"
            onClick={() => setOpen(false)}
          >
            <User className="h-4 w-4" />
            {t("profileMenu.profile")}
          </Link>
          <Link
            to="/orders"
            className="flex items-center gap-2 rounded-xl px-3 py-2 transition hover:bg-white/10"
            onClick={() => setOpen(false)}
          >
            <ShoppingBag className="h-4 w-4" />
            {t("profileMenu.orders")}
          </Link>
          <Link
            to="/settings"
            className="flex items-center gap-2 rounded-xl px-3 py-2 transition hover:bg-white/10"
            onClick={() => setOpen(false)}
          >
            <Settings className="h-4 w-4" />
            {t("profileMenu.settings")}
          </Link>
          <div className="my-2 h-px bg-white/10" />
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-white/10"
            onClick={onLogout}
          >
            <LogOut className="h-4 w-4" />
            {t("profileMenu.logout")}
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
