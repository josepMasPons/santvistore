// --- REVISAT VERSIO 6   10/03/2025  ---------------
import React, { useState, useEffect } from "react";
import { Container, Row,Navbar, Nav,  Col, Card, Button, Image} from "react-bootstrap";
import { collection, getDocs } from 'firebase/firestore'; 
import { ref as refCar, listAll, getDownloadURL } from 'firebase/storage'; 
import { storageCar, db } from '../firebaseLoc'; 
import logoSV from "../assets/logoSV.png"; 
import foto01 from "../imatges/imatge01.jpg";
import foto02 from "../imatges/imatge03.jpg";
import foto03 from "../imatges/imatge04.jpg";
import foto04 from "../imatges/imatge05.jpg";
import foto05 from "../imatges/imatge06.jpg";
import { useNavigate } from "react-router-dom";
import "./JMLogin.css";
import JMHeader from "./JMHeader";

function JMCos() {
  const [sitaller, setSitaller] = useState(false);   
  const [data, setData] = useState([]);   
  const [nnivell, setNnivell] = useState('soci');
  const [nom, setNom] = useState(localStorage.getItem('PassNom') || '');
  const [password, setPassword] = useState(localStorage.getItem('PassWord') || '');
  const [roba,   setRoba]   = useState(password.charAt(0) );
  const [mobili, setMobili] = useState(password.charAt(1) );
  const [tecnic, setTecnic] = useState(password.charAt(2) );
  const [taller, setTaller] = useState(password.charAt(3) );
  const [util,  setUtil]   = useState(password.charAt(4) );
  const [prestec, setPrestec] = useState(localStorage.getItem('Prestec'));
  // console.log( 'claus - '+ roba,mobili,tecnic,taller);
  const navigate=useNavigate();


  useEffect(() => {
    if(password.charAt(12) === 'X') {setNnivell('Autoritzat')};     
    if(password.charAt(11) === 'X') {setNnivell('Administrador  ')};
    if(password.charAt(10) === 'X') {setNnivell('Administrador S')}; 
    localStorage.setItem('Nnivell', nnivell);     
   }, [password, nnivell]); 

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
  useEffect(() => {  
          const fetchData = async () => {
           const linksCollection = collection(db, 'SantviNoms');
           try {
            const querySnapshot = await getDocs(linksCollection);
            const linksData = querySnapshot.docs.map(doc => ({
              codi: doc.data().c00,
              nom: doc.data().c01,
              tip: doc.data().c02,            
              ...doc.data()
            }));
          setData(linksData);
          } catch (error) {
            console.error('Error llegint documents: ', error);
          }
        };
        fetchData();          
      },[]);
 useEffect(() => {  
  const fetchnoms = async () => {
    data.forEach((itemx, indexx) => {
      localStorage.setItem(`SantviNom-tip${indexx}`, itemx.tip);
      localStorage.setItem(`SantviNom-codi${indexx}`, itemx.codi);
      localStorage.setItem(`SantviNom-nom${indexx}`, itemx.nom);
    });
  };
  fetchnoms();                    
}, [data]);

  const handlePantallaChange = (ident) => {
    localStorage.setItem('MemVLletra', ''); 
    localStorage.setItem('MemVNom', ''); 
    if(ident.charAt(0) === 'T' && ident.charAt(1) === 'è') {
      localStorage.setItem('M_ident', 'Tecnic');
      localStorage.setItem('M_ident2', 'E');
      navigate('/Generic04');  
    } else {
      if(ident.charAt(0) === 'U' && ident.charAt(1) === 't') {
        localStorage.setItem('M_ident', 'Utillatge');  
        localStorage.setItem('M_ident2', 'U');
        navigate('/Generic04');  
       
      } else {
        if(ident.charAt(0) === 'V' && ident.charAt(1) === 'e') {
          localStorage.setItem('M_ident', 'Vestuari');
          localStorage.setItem('M_ident2', 'R');
          navigate('/Generic04');  
         
        } else {
          if(ident.charAt(0) === 'M' && ident.charAt(1) === 'o') {
          localStorage.setItem('M_ident', 'Mobiliari');
          localStorage.setItem('M_ident2', 'M');
          navigate('/Generic04');  
          
          } else {
            localStorage.setItem('M_ident', 'Taller teatre');
            localStorage.setItem('M_ident2', 'T');
             navigate('/JMCosT');
                
          }      
        }
      }
    }          
  };  
  const categories = [
    ...(roba ===   'X' ? [{ name: 'Vestuari',      image: foto01 }] : []),
    ...(mobili === 'X' ? [{ name: 'Mobiliari',     image: foto02 }] : []),
    ...(tecnic === 'X' ? [{ name: 'Tècnic',        image: foto03 }] : []),
    ...(taller === 'X' ? [{ name: 'Taller teatre', image: foto04 }] : []),
    ...(util   === 'X' ? [{ name: 'Utillatge',     image: foto05 }] : []),
  ];
 return (
  <>
    <JMHeader />
    <div>
      <Navbar className="SVNavbar shadow mb-4" variant="light" expand="lg">
        <Container>
          <Navbar.Toggle aria-controls="basic-navbar-nav" className="me-3" />
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav className="d-flex gap-3 me-4">
              {password.charAt(12) === 'X' && (
              <Nav.Link
                onClick={() => navigate("/JMContra")}
                className="border px-3 py-1 rounded"
              >
                Gestió password
              </Nav.Link>
              )}

              {password.charAt(11) === 'X' && (
                <>
                  <Nav.Link
                    onClick={() => navigate("/JMAltaKey")}
                    className="border px-3 py-1 rounded"
                  >
                    Permisos
                  </Nav.Link>
                  <Nav.Link
                    onClick={() => navigate("/Visites")}
                    className="border px-3 py-1 rounded"
                  >
                    Últims moviments
                  </Nav.Link>
                </>
              )}

              {password.charAt(10) === 'X' && (
                <Nav.Link
                  onClick={() => navigate("/Backup")}
                  className="border px-3 py-1 rounded"
                >
                  Backups
                </Nav.Link>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="mt-1 px-4">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="text-center shadow">
              <Card.Header as="h2" className="SvTitulo">
                Inventaris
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
          onClick={() => navigate('/JMLogin')}
        >    
           Enrere
        </Button>
      </div>
    </div>
  </>
);
};
export default JMCos;