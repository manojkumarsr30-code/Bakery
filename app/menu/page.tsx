import { Suspense } from "react";
import MenuClient from "./MenuClient";
export const metadata = { title: "Menu" };
export default function Page() { return <Suspense><MenuClient /></Suspense>; }
