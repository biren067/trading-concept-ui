import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "@/styles/header.module.css";
import { useAuth } from "@/store/AuthContext";
function Header() {
  const { isLoggedIn, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isLinkActive = (href) => router.pathname === href;
  const handleLogout = () => {
    logout(); // call logout function from context
  };
  return (
    <>
      <div
        className={`flex justify-between items-center px-2 py-3 z-50 sm:font-sans ${styles.headerbar}`}
      >
        <div className="flex justify-center items-center gap-5 mx-auto">
          <div className={isLinkActive("/") ? `${styles.menu}` : ""}>
            <Link href="/">Home</Link>
          </div>
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className={`text-sm font-medium hover:text-blue-600 ${
                pathname === "/logout" ? "text-yellow-300" : "text-white"
              }`}
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className={`text-sm font-medium hover:text-blue-600 ${
                pathname === "/login" ? "text-yellow-300" : "text-white"
              }`}
            >
              Login
            </Link>
          )}
          {/* <div className={isLinkActive('/page/pending') ? `${styles.menu}` : ''}>
            <Link href='/page/pending'>Pending</Link>
          </div> */}
        </div>
      </div>
    </>
  );
}

export default Header;
