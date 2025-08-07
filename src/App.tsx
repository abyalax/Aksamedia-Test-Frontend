import { Outlet } from "react-router-dom";
import { Suspense, useEffect } from "react";
import { Loading } from "@/components/fragments/loading";
import SessionProvider from "@/components/providers/session";
import { Dropdown } from "@/components/ui/dropdown";
import { useSessionStore } from "./stores/use-session";

export default function App() {
  const user = useSessionStore((s) => s.session.user);
  const setPreference = useSessionStore((s) => s.setPreference);

  useEffect(() => {
    const userPreference = user?.preference || "system";
    let selectedTheme: "light" | "dark" | "system";
    if (userPreference === "light" || userPreference === "dark") {
      selectedTheme = userPreference;
    } else {
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        selectedTheme = "dark";
      } else {
        selectedTheme = "light";
      }
    }
    localStorage.setItem("theme", selectedTheme);
    document.body.classList.remove("light", "dark");
    document.body.classList.add(selectedTheme);
  }, [user?.preference]);
  return (
    <Suspense fallback={<Loading />}>
      <SessionProvider>
        <section className="min-h-screen w-full bg-[#f1f3f5] dark:bg-black text-black dark:text-white p-6">
          <nav className="fixed bg-[#f1f3f5] dark:bg-black top-0 left-0 right-0 z-50 h-[4rem] p-6 flex justify-between items-center border-b-2 border-slate-500">
            <div className="flex gap-2">
              <p>Abya's Project Test</p>
            </div>
            <div className="flex flex-col gap-1">
              <Dropdown>
                <Dropdown.Trigger>
                  <button className="flex items-center space-x-2 px-4 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
                    <span className="font-medium">{user?.name ? user.name : "Guest"}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </Dropdown.Trigger>
                <Dropdown.Content>
                  <button
                    onClick={() => setPreference("system")}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    System Theme
                  </button>
                  <button
                    onClick={() => setPreference("light")}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    Light Theme
                  </button>
                  <button
                    onClick={() => setPreference("dark")}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    Dark Theme
                  </button>
                  <button
                    onClick={() => {
                      console.log("Logout");
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    Logout
                  </button>
                </Dropdown.Content>
              </Dropdown>
            </div>
          </nav>
          <main className="pt-[4rem]">
            <Outlet />
          </main>
        </section>
      </SessionProvider>
    </Suspense>
  );
}
