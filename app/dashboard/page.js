"use client";

import styles from "./dashboard.module.css";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthGuard from "../components/AuthGuard";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.push("/");
  }, []);

  return (
    
     <div>
      <div className={styles.navbar}>
        Dashboard
      </div>

      <div className={styles.content}>
        <div className={styles.card}>
          <h2>Welcome 👋</h2>
          <p>You are logged in successfully.</p>
        </div>
      </div>
    </div>
        
  );
}
