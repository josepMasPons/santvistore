
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { emoji } from "./emoji";

  const Versio = () => {
    const navigate=useNavigate();
    let Versio01 = emoji.teatre + 'SantviStore / Versió 14.2';
    let Versio02 = emoji.rellotge + '07-2026 ';
    let Versio03 = emoji.usuari + 'Copyright 2026 Jmas  /  http://www.josepmaspons.cat';
    let Versio04 = '--------------------------------------------------';
    let Versio05 = '------ pendent Pantalla05    incloir-hi SantviLog  ----';
    let Versio06 = '------ inclou generar PDF i anular App.js -----------------------------';
    localStorage.setItem('Versio01', Versio01);
    localStorage.setItem('Versio02', Versio02);
    localStorage.setItem('Versio03', Versio03);
    localStorage.setItem('Versio04', Versio04);
    localStorage.setItem('Versio05', Versio05);
    localStorage.setItem('Versio06', Versio06);

    return (
    <div></div>      
 )
};
export default Versio;
