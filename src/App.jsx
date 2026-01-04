import { useEffect, useState } from 'react'
import './App.css'
import { MdDarkMode } from "react-icons/md";
import { IoSunnyOutline } from "react-icons/io5";

function App() {

  let [theme, setTheme] = useState('light')
  let togglebutton = () => {
    let newtheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newtheme)

    document.documentElement.classList.toggle(
      "dark",
      newtheme === "dark"
    );

    localStorage.setItem('theme', newtheme)
  }

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    setTheme(storedTheme);

    document.documentElement.classList.toggle(
      "dark",
      storedTheme === "dark"
    );
  }, [])


  return (
    <>
      <div className="flex flex-col gap-2 justify-center h-screen items-center bg-slate-50 dark:bg-[#0f172a] transition-colors duration-500">
        <button
          onClick={togglebutton}
          className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:border-purple-500 dark:hover:border-purple-400 transition-all duration-300 cursor-pointer"
        >
          <div className="relative text-2xl transition-transform duration-500 group-hover:rotate-12">
            {theme === 'light' ? (
              <MdDarkMode className="text-slate-600 group-hover:text-purple-600" />
            ) : (
              <IoSunnyOutline className="text-yellow-400 group-hover:text-yellow-300" />
            )}
          </div>
        </button>

        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Currently in <span className="text-purple-600 dark:text-purple-400">{theme} mode</span>
        </p>
      </div>
    </>
  )
}


export default App
