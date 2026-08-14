// -------  Versió   per base de dades SANTVIFLIX -----------------
import React from 'react';
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { db } from "../firebaseLoc";
import { collection, getDocs, query, limit } from 'firebase/firestore';
import { Navbar, Container, Row, Col, Card, Button } from "react-bootstrap";
import JMHeader from "./JMHeader";
import './Visites.css';

function Visites() {
  const navigate = useNavigate();
  let Program = 'Visites';
  const [passNom, setPassNom] = useState(localStorage.getItem('PassNom'));
  const [anyx, setAnyx] = useState(localStorage.getItem('Proces051') || '');
  const [paraulax, setParaulax] = useState(localStorage.getItem('Proces052') || '');
  const [data, setData] = useState([]);
  const [filaSel, setFilaSel] = useState(null);

  // Evitar sortida amb el botó enrere
  useEffect(() => {
    const anularReturn = (event) => {
      event.preventDefault();
      if (window.history.state && window.history.state.preventExit) {
        navigate(0);
      }
    };
    window.history.pushState({ preventExit: true }, '');
    window.addEventListener('popstate', anularReturn);
    return () => {
      window.removeEventListener('popstate', anularReturn);
      window.history.replaceState(null, '');
    };
  }, [navigate]);

  // Fetch de dades per mostrar fins a 50 registres




  
  useEffect(() => {
     const fetchData = async () => {
        const linksCollection = collection(db, 'SantviLog');
        try {
          // Recupera màxim 100 registres
          const querySnapshot = await getDocs(query(linksCollection, limit(100)));
          const linksData = querySnapshot.docs.map(doc => {
            const data = doc.data();
            
            // Modificar el valor de 'clase' segons el seu contingut
            let clase = data.C03_clase;
            if (clase === 'R') {
              clase = 'Vestuari';  // Si clase és 'R', assignar 'Vestuari'
            } else if (clase === 'M') {
              clase = 'Mobiliari';  // Si clase és 'M', assignar 'Mobiliari'
            }
    
            // Retornar l'objecte amb la propietat 'clase' modificada
            return {
              ident: data.C00_ident,
              mail: data.C01_mail,
              usuari: data.C02_usuari,
              clase: clase,  // Utilitzar la variable 'clase' modificada
              nom: data.C04_nom,
              obra: data.C05_obra,
              inici: data.C06_inici,
              final: data.C07_final,
              notes: data.C08_notes,
              ...data
            };
          });
    
          // Actualitzar l'estat amb les dades modificades
          setData(linksData);
        } catch (error) {
          console.error('Error llegint documents: ', error);
        }
      };
    
      fetchData();
       
  }, [anyx, paraulax]);
  function Sacabat() {    
     navigate('/JMCos');
}  

  return (
    <>
      <JMHeader /> 
      <div >
        <Container className='mt-0'>
          <Navbar className="SVNavbarVI shadow justify-content-center mt-0 py-1">
            <Navbar.Brand href="/">
              <span className="brand-title3VI">usuari : {passNom}</span>
            </Navbar.Brand>
          </Navbar>
          <br />
          <div className='mt-3 text-center'>
                    <Button className="mb-2" 
                            variant="warning"
                            size='sm'
                            onClick={Sacabat}>                                      
                            Enrere
                    </Button>
                </div>
          <Row className='justify-content-center'>
            <Col md={8}>
              <Card.Header className='text-centerVI fs-5 fw-bold'>
                Relació d'accesos  (últimes 100 visites)
              </Card.Header>
              <Card.Body>
                <div className='table-responsiveVI'>
                  <table className='BtablaVI'>
                    <thead>
                      <tr>
                        <th className='BTabla-tempVI'>Soci</th>
                        <th className='BTabla-tempVI'>Clase</th>
                        <th className='BTabla-tempVI'>Nom</th>
                        <th className='BTabla-tempVI'>Acció</th>
                        <th className='BTabla-tempVI'>Data</th>
                      </tr>
                    </thead>
                    <br></br>
                    <tbody>
                      {data.map((item, index) => (
                        <tr key={index}
                          style={{
                            backgroundColor: filaSel === index ? 'yellow' : 'transparent',
                            cursor: 'pointer'
                          }}>
                          <td className="VTabla-nom1VI">{item.usuari}</td>
                          <td className="VTabla-tempVI">{item.clase}</td>
                          <td className="VTabla-nom2VI">{item.nom}</td>
                          <td className="VTabla-nom1VI">{item.obra}</td>
                          <td className="VTabla-nom1VI">{item.inici}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                
              </Card.Body>
            </Col>
          </Row>
          <div className='mt-3 text-center'>
                    <Button className="mb-2" 
                            variant="warning"
                            size='sm'
                            onClick={Sacabat}>                                      
                            Enrere
                    </Button>
                   
                </div>
        </Container>
      </div>
    </>
  );
}

export default Visites;
