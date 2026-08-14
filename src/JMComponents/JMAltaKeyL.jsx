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
      const linksCollection = collection(db, 'SantviStoreK');
      try {
        // Recupera màxim 1000 registres
        const querySnapshot = await getDocs(query(linksCollection, limit(1000)));
        const linksData = querySnapshot.docs.map(doc => {
          const data = doc.data();
          if (data.password && data.password.includes('X')) {
           return {
              clase: data.clase,
              codi: data.codi,
              mail: data.mail,
              notes: data.notes,
              password: data.password,            
              roba:     data.password.charAt(0) === 'X' ? data.password.charAt(0) : '',
              mobiliari:data.password.charAt(1) === 'X' ? data.password.charAt(1) : '',
              tecnics:  data.password.charAt(2) === 'X' ? data.password.charAt(2) : '',
              taller:   data.password.charAt(3) === 'X' ? data.password.charAt(3) : '',
              utill:    data.password.charAt(4) === 'X' ? data.password.charAt(4) : '',
              admin:    data.password.charAt(11) === 'X' ? data.password.charAt(11) : '',
              usu:      data.password.charAt(12) === 'X' ? data.password.charAt(12) : '',
              ...data
            };
          }
          return null; // Retorna null si el password és buit o només espais
        })
        .filter(item => item !== null);
    
          setData(linksData);
        } catch (error) {
          console.error('Error llegint documents: ', error);
        }
      };
    
      fetchData();
       
  }, [anyx, paraulax]);
  function Sacabat() {    
     navigate('/JMAltaKey');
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
                    <Button className="mt-1 custom-logout-btn small-buttonP4" 
                            variant="light"
                            onClick={Sacabat}>                                      
                            <i className="fas fa-sign-out-alt"></i>  Enrere
                    </Button>
                </div>
          <Row className='justify-content-center'>
            <Col md={8}>
              <Card.Header className='text-centerVI fs-5 fw-bold'>
                Relació d'usuaris de SantviStore amb permís
              </Card.Header>
              <br></br>
              <Card.Body>
                <div className='table-responsiveVI'>
                  <table className='BtablaVI'>
                    <thead>
                      <tr>
                        <th className='BTabla-tempVI'>Nom </th>
                        <th className='BTabla-tempVI'>Mail</th>
                        <th className='BTabla-tempVI'>Roba</th>
                        <th className='BTabla-tempVI'>Mob.</th>
                        <th className='BTabla-tempVI'>Tecnic</th>
                        <th className='BTabla-tempVI'>Taller</th>
                        <th className='BTabla-tempVI'>Utill.</th>
                        <th className='BTabla-tempVI'>canvis</th>                        
                        <th className='BTabla-tempVI'>Admin.</th>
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
                           <td className="VTabla-tempVI">{item.notes}</td>
                          <td className="VTabla-nom2VI">{item.mail}</td>
                          <td className="VTabla-nom1VI">{item.roba}</td>
                          <td className="VTabla-nom1VI">{item.mobiliari}</td>
                          <td className="VTabla-nom1VI">{item.tecnics}</td>
                          <td className="VTabla-nom1VI">{item.taller}</td>
                          <td className="VTabla-nom1VI">{item.utill}</td>
                          <td className="VTabla-nom1VI">{item.usu}</td>   
                          <td className="VTabla-nom1VI">{item.admin}</td>
                         
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                
              </Card.Body>
            </Col>
          </Row>
          <div className='mt-3 text-center'>
                    <Button className="mt-1 custom-logout-btn small-buttonP4" 
                            variant="light"
                            onClick={Sacabat}>                                      
                            <i className="fas fa-sign-out-alt"></i>  Enrere
                    </Button>
                </div>
        </Container>
      </div>
    </>
  );
}

export default Visites;
