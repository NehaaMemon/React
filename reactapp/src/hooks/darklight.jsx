import { createContext, use, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({children}) =>{
    const [theme,setTheme] = useState("light");
    const handleToggle = () =>{
      return  setTheme((prev) => (prev === "light" ? "dark" : "light")) ;
    }
    return <ThemeContext.Provider value={{ theme , handleToggle }} >
        {children}
    </ThemeContext.Provider>
}

export const DarkLight = () =>{
    const {theme ,handleToggle} = use(ThemeContext);
    return (
        <div className={` flex flex-col text-center justify-center items-center h-lvh  ${theme === "dark" ? "bg-gray-800" : "bg-amber-50"} `}>
            <h1 className={`text-5xl  font-extrabold  leading-loose ${theme === "light" ? "text-gray-500" : "text-white"}`}>Welcome React Dark Mode Website</h1>
            <p className={`text-4xl font-semibold leading-loose ${theme === "light" ? "text-gray-500" : "text-white"}`}> Hello ! My React 19 ✌</p>
            <button onClick={handleToggle}
            className= "w-fit align-center bg-blue-500 leading-loose hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 rounded">
                 {theme === "light" ? "Click for dark mode" : "Click for Light mode"}</button>
        </div>
    )
}
