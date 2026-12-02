"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./menu.module.css";

const links = [
  { href: "/", label: "Início" },
  { href: "/gato", label: "Gato" },
  { href: "/cachorro", label: "Cachorro" },
];

export default function NavMenu() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Menu principal">
      <ul className={styles.lista}>
        {links.map((item) => {
          const ativo = pathname === item.href;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`${styles.link} ${ativo ? styles.ativo : ""}`}
                aria-current={ativo ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
