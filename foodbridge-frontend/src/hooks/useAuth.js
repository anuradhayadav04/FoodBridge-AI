"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export default function useAuth() {
  const [user, setUser] =
    useState(null);

  useEffect(() => {
    const token =
      Cookies.get("access_token");

    if (token) {
      setUser(true);
    }
  }, []);

  return { user };
}