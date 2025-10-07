import { useState } from "react";

const Navbar = () => {

    let [isDark, setDark] = useState(false)

    function change(){
        document.documentElement.classList.toggle("dark");
    }

  return (
    <div className="pt-2 w-30 h-10 ml-30 text-center rounded-xl bg-white dark:bg-gray-800 text-black dark:text-white">
        <button onClick={change}>{isDark ? "Light Mode": "Dark Mode"}</button>
    </div>
  )
}

export default Navbar