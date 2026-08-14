// --- REVISAT VERSIO 6   10/03/2025  ---------------
import React, { useState, useEffect } from "react";
import { Container, Row,Navbar, Nav,  Col, Card, Button, Image} from "react-bootstrap";
import { collection, getDocs } from 'firebase/firestore'; 
import { ref as refCar, listAll, getDownloadURL } from 'firebase/storage'; 
import { storageCar, db } from '../firebaseLoc'; 
import logoSV from "../assets/logoSV.png"; 

import foto01     from "../imatges/imatge01.jpg";
import foto02     from "../imatges/maquillatge.jpg";
import foto03     from "../imatges/imatge06.jpg";
import foto04     from "../imatges/U-01.jpg";
import foto05     from "../imatges/imatge05.jpg";
import { useNavigate } from "react-router-dom";
import "./JMLogin.css";
import JMHeader from "./JMHeader";

function JMCos() {
  const [roba,   setRoba]   = useState('X');
  const [mobili, setMobili] = useState('X');
  const [tecnic, setTecnic] = useState('X');
  const [taller, setTaller] = useState('X');
  const [util,  setUtil]    = useState('X');
  const navigate=useNavigate();
   useEffect(() => {
    const anularReturn = (event) => {
      event.preventDefault();

       // 1.- evita que el butó enrere et tregui de l'aplicació
      if (window.history.state && window.history.state.preventExit) {
        navigate(0);
      }
    }
       // 2.- afageix un estat al historial per no surtir directament
    window.history.pushState({preventExit: true},'');
       // 3.- Gestiona events del butó enrere
    window.addEventListener('popstate',anularReturn);
       // 4.- Neteja 
    return () => {
      window.removeEventListener('popstate',anularReturn);
      window.history.replaceState(null,'');
    }
   }, [navigate]);
    //************************************************** */
 
  const handlePantallaChange = (ident) => {
       //localStorage.setItem('M_ident2', 'T');
    if(ident.charAt(0) === 'V') {
      localStorage.setItem('M_ident3', 'V');
      localStorage.setItem('M_ident4', 'Vestuaris');
    } 
    if(ident.charAt(0) === 'M') {
      localStorage.setItem('M_ident3', 'M');
      localStorage.setItem('M_ident4', 'Maquillatge');
    } 
    if(ident.charAt(0) === 'Ú') {
      localStorage.setItem('M_ident3', 'U');
      localStorage.setItem('M_ident4', 'Útils');
    } 
    if(ident.charAt(0) === 'U') {
      localStorage.setItem('M_ident3', 'Z');
      localStorage.setItem('M_ident4', 'Utill.Magatzem');
    } 
    if(ident.charAt(0) === 'L') {
      localStorage.setItem('M_ident3', 'L');
      localStorage.setItem('M_ident4', 'Lleure');
    } 
    navigate('/Generic04');  
       
  };  
  const categories = [
    ...(roba ===   'X' ? [{ name: 'Vestuaris',      image: foto01 }] : []),
    ...(mobili === 'X' ? [{ name: 'Maquillatge',    image: foto02 }] : []),
    ...(tecnic === 'X' ? [{ name: 'Útils',          image: foto03 }] : []),
    ...(taller === 'X' ? [{ name: 'Utill.Magatzem', image: foto04 }] : []),
    ...(util   === 'X' ? [{ name: 'Lleure',         image: foto05 }] : []),
  ];
 return (
  <>
    <JMHeader />
    <div>
      <Container className="mt-1 px-4">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="text-center shadow">
              <Card.Header as="h2" className="SvTitulo">
                Inventaris Taller teatre
              </Card.Header>
              <Card.Body>
                <Row>
                  {categories.map((category, index) => (
                    <Col xs={6} md={4} className="mb-4" key={index}>
                      <Button
                        variant="light"
                        className="category-button"
                        onClick={() => handlePantallaChange(category.name)}
                      >
                        <Image
                          src={category.image}
                          alt={category.name}
                          fluid
                          thumbnail
                          className="fotos_cos"
                        />
                        <div className="brand-title3">{category.name}</div>
                      </Button>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <br></br>
      <div className="d-flex gap-3 justify-content-center">
              <Button
                className="mb-2"
                variant="warning"
                size='sm'
                onClick={() => navigate('/JMCos')}
              >    
                 Enrere
              </Button>
       </div>
    </div>
  </>
);
};
export default JMCos;