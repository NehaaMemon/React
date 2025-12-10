import { useState } from "react";

export const ColorChanger = () =>{
    const [bgcolor,setbgColor] = useState("");
      const [bgcolor2,setbgColor2] = useState("");
    const handleColor = () =>{
        let colo = "0123456789ABCDEF";
        let hex = '#';
        for(let i = 0; i < 6; i++){
            hex +=colo[Math.floor(Math.random()* 16 )];

        }
        setbgColor(hex);
         let colos = "0123456789ABCDEF";
        let hexs = '#';
        for(let i = 0; i < 6; i++){
            hexs +=colos[Math.floor(Math.random()* 16 )];
        }
        setbgColor2(hexs);



    }

    return (
        <div className="container" style={{
        height: "100vh",
        width: "100vw",
         backgroundImage: `linear-gradient(${bgcolor}, ${bgcolor2})`,
        backgroundRepeat : "no-repeat",
        transition: "0.4s",
    
      }}
      >
            <p>Background Gradiant changer</p>
            <button onClick={handleColor}>Click me to chnage color</button>

        </div>
    )
}
