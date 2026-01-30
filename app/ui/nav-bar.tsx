'use client';
import { useState } from "react";
import NavDetails from "./nav-details";

export default function NavBar() {
    const [dark, setDark] = useState(false);
  return (
    <NavDetails dark={dark} setDark={() => setDark(!dark)} />
  );
  console.log(dark);
}
