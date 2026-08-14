// --- REVISAT VERSIO 6   10/03/2025  ---------------
import { Container, Navbar, Nav } from "react-bootstrap";
import logoSV from "../assets/logoSV.png";
import React, { useState, useEffect } from "react";
import "./JMHeader.css";

function JMHeader() {
  const [nom, setNom] = useState(localStorage.getItem('PassNom') || '');
  const [mail, setMail] = useState(localStorage.getItem('PassMail') || '');
  const [nnivell, setNnivell] = useState(Number(localStorage.getItem('Nnivell')) || '');
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
     //console.log("Executant cada segon");
      setNom(localStorage.getItem('PassNom'));
      setNnivell(localStorage.getItem('Nnivell'));
      setCount((prevCount) => prevCount + 1);
      if (count >= 4) {
       // console.log("Desmuntant l'interval després de 5 execucions!");
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [count]);

  return (
    <div className="inventari-requadreH">
      <Navbar className="SVNavbarH shadow mb-2" variant="light">
        <Container className="px-4">
          <Navbar.Brand href="/" className="d-flex align-items-center gap-3">
            <img
              alt=""
              src={logoSV}
              width="30"
              height="30"
              className="d-inline-block align-top"
            />
            <div>
              <span className="brand-title3H">Teatre Sant Vicenç 
               
                ( SV-Santvi Store )
              </span>
              {nom !== '' && (
                <div className="brand-title3H usuari">
                  (Usuari : {nom})
                  {/* Si vols mostrar el nivell, descomenta la línia següent */}
                  {/* <span>({nnivell})</span> */}
                </div>
              )}
            </div>
          </Navbar.Brand>
        </Container>
      </Navbar>
    </div>
  );
}

export default JMHeader;
