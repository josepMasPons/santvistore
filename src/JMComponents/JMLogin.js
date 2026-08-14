import React, { useState, useEffect, useRef} from "react";
import 'bootstrap/dist/css/bootstrap.min.css'; 
import { Form, Button, Container, Row, Col, Card, Nav, Navbar, InputGroup} from "react-bootstrap";
import { collection, getDocs } from "firebase/firestore";
import { db } from '../firebaseLoc'; 
import { useNavigate, useLocation } from "react-router-dom";
import "./JMLogin.css";
import JMHeader from "./JMHeader";
import Versio from "../Backups/Versio";
const JMLogin = () => { 
  const [data, setData] = useState([]);   
  const [email, setEmail] = useState(localStorage.getItem('PassMail') || '');
  const [emailP, setEmailP] = useState('');
  const [emailError, setEmailError] = useState("");
  const [emailErrorP, setEmailErrorP] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const [param,setParam] = useState(localStorage.getItem('Param'));   
  const [loading, setLoading] = useState(true);
  const [contra,setContra]= useState('');
  const [contraError, setContraError] = useState ('');
  const [siContra, setSiContra] = useState(false);
 
  
  useEffect(() => {
    const params= new URLSearchParams(location.search);
    const email=params.get('email');
    if(email) {
      localStorage.setItem('Param',email);
    } else {
      localStorage.setItem('Param', 'X');
    }
  },[location]);
  useEffect(() => {
    setParam(localStorage.getItem('Param'));
    if(localStorage.getItem('Param') != 'X' && loading === false) {
          handleSubmitParam();
         }
  },[loading]);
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

  const validateEmail = (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
  useEffect(() => {
    const fetchData = async () => {
      const linksCollection = collection(db, 'SantviStoreK');
      try {
        const querySnapshot = await getDocs(linksCollection);
        const linksData = querySnapshot.docs.map(doc => ({
          codi: doc.data().codi,
          clase: doc.data().clase,
          mail: doc.data().mail,
          notes: doc.data().notes,
          nivell: doc.data().nivell,
          password: doc.data().password,
          contra: doc.data().contra,

          ...doc.data(),
        }));
        setData(linksData);
      } catch (error) {
        console.error('Error llegint santviStoreK: ', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const checkIfEmailExists = (email) => data.some(item => item.mail === email);
//----------------------------------------------
const inputRef = useRef();
const handleSubmitPassword = (eventx) => {
    eventx.preventDefault(); 
    const normalizedEmail = normalizeString(email); 
    const userData = data.find(item => normalizeString(item.mail) === normalizedEmail);
    console.log('password --- ' + contra  + ' / ' + userData.contra)
    if (contra !== userData.contra) {
      setContraError('****  Password error *****');
      setContra(''); 
      inputRef.current?.focus();
      return;
    }
    const user = {
      email: userData.mail,
      nom: userData.notes,
      clase: userData.clase,
      password: userData.password
       
    };
    localStorage.setItem('PassMail', user.email);
    localStorage.setItem('PassNom', user.nom);
    localStorage.setItem('PassNiv', user.clase);
    localStorage.setItem('PassWord', user.password);
    localStorage.setItem('Programa', '/Pantalla02');
   
    navigate('/JMCos');
    return;
};
const normalizeString = (str) => {
  if (!str || typeof str !== 'string') return ''; // gestiona null, undefined, etc.
  const original = str;
  const lowered = str.toLowerCase().trim();
  const noAccents = lowered.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const noSpaces = noAccents.replace(/\s+/g, '');
  //console.log(`Normalitzant: "${original}" → "${noSpaces}"`);
  return noSpaces;
};
 const handleSubmitP = (event) => {
    event.preventDefault();
    if (!validateEmail(emailP)) {
       setEmailErrorP('El correu no és vàlid (3)');
       return;
    }
    const userExistsP = checkIfEmailExists(emailP);      
    if (!userExistsP) {
       setEmailErrorP('Demani permisos al administrador per accedir !!!');
       return;
    }
    const userDataP = data.find(item => item.mail === emailP);
    if (!userDataP) {
       setEmailErrorP('No està creat el compte correctament !!!');
       return;
    }
    localStorage.setItem('PassMailP', userDataP.mail);
    localStorage.setItem('PassNom', userDataP.notes); 
    localStorage.setItem('PassWord', '00000000000000');
    localStorage.setItem('Prestec', 'S');
    navigate('/JMSolicPr');
 } 

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateEmail(email)) {
       setEmailError('El correu no és vàlid (1)');
       return;
    }
    const userExists = checkIfEmailExists(email);      
    if (!userExists) {
       setEmailError('Demani permisos al administrador per accedir !!!');
       return;
    }
    const userData = data.find(item => item.mail === email);
    if (!userData) {
       setEmailError('No està creat el compte correctament !!!');
       return;
    }
    localStorage.setItem('PassMail', userData.mail);
    localStorage.setItem('PassNom', userData.notes); 
    localStorage.setItem('PassWord', userData.password);
    localStorage.setItem('Prestec', 'N');
    if (userData.password.charAt(12) != 'X' ) {
      navigate('/JMCos');
      return; 
    }
       
    if (!userData.contra || userData.contra.trim() === '') {
        navigate('/JMContra');
        return;
    }
    setContra(userData.contra);
    setSiContra(true);       
    //navigate('/JMCos'); 
   
     
  };
  const handleSubmitParam = () => {
    //console.log('Entrat e-mail - ' + param);
    setEmail(param);    
    if (validateEmail(param)) {
      const userExists = checkIfEmailExists(param);      
      if (userExists) {
        const userData = data.find(item => item.mail === param);
        if (userData) {
          const user = {
            email: userData.mail,
            nom: userData.notes, 
            clase: userData.clase,
            password: userData.password 
          };

          console.log('Usuari trobat - ' + user.email + ' - ' + user.nom + '  - ' + user.clase);
          
          localStorage.setItem('PassMail', user.email);
          localStorage.setItem('PassNom', user.nom); 
          localStorage.setItem('PassNiv', user.clase);
          localStorage.setItem('PassWord', user.password);
          localStorage.setItem('Programa', '/JMCos');
          navigate('/JMCos')
          setEmailError('E-Mail correcte. Pots iniciar sessió');
        }
      } else {
        setEmailError('Demani permisos al administrador per accedir !!!');
      }
    } else {
      setEmailError('El correu no és vàlid (2)');
    }
  };

  return (
    <>
      <div>
      <Versio/>      
    </div>
      <JMHeader />      
      <div className="d-flex justify-content-center">
        <Navbar className="SVNavbar shadow mb-4" variant="light" expand="lg">
          <Container className="text-center">
            <Navbar.Brand className="d-flex flex-column align-items-center">
              <span className="brand-title2">Confecció dels inventaris </span>
              <span className="brand-title3">Eina per a cosidores, tramoies,</span>
              <span className="brand-title3">tècnics, Taller i altres seccions.</span>
            </Navbar.Brand>
        </Container>    
          <Navbar.Toggle aria-controls="basic-navbar-nav" className="me-3" />    
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav className="d-flex gap-3 me-4">     
              <Nav.Link onClick={() => navigate("/JMCopyRight")}
                      className="border px-3 py-1 rounded">CopyRight</Nav.Link>
              <Nav.Link onClick={() => navigate ("/JMTermsConditions")}
                       className="border px-3 py-1 rounded">Termes i condicions</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Navbar>
      </div>  
 <Container className="mt-4 px-4">
  <Row className="justify-content-center">
    <Col xs={12} sm={10} md={5} lg={4}>  
      <Card className="shadow">
        <Card.Header className="text-center fs-5 fw-bold">Identificació</Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formBasicEmail">
              <Form.Label>Correu electrònic</Form.Label>
              <Form.Control
                type="email"
                style={{ color: '#1a73e8' }} 
                placeholder="Introdueix e-mail autoritzat"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setEmailError('');
                }}
                required
              />
              {emailError && <div className="text-danger mt-2">{emailError}</div>}
            </Form.Group>
            <div>
              <Button className="mt-3 custom-logout-btn small-button"  type="submit">
                <i className="fas fa-sign-out-alt"></i> Accés Només Autoritzats
              </Button>
            </div>
          </Form>

          {siContra && (
            <Form onSubmit={handleSubmitPassword}>
              <Form.Group controlId="formBasicPassword" className="mt-3">
                <InputGroup>
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    onChange={(eventx) => {
                      setContra(eventx.target.value);
                      setContraError('');
                    }}
                    required
                  />
                  <Button variant="primary" type="submit" className="ms-2 btn-sm">
                    <i className="fas fa-key"></i> Password
                  </Button>
                </InputGroup>
                {contraError && (
                  <div className="text-danger mt-1 fw-bold">{contraError}</div>
                )}
              </Form.Group>
            </Form>
          )}
        </Card.Body>
      </Card>
    </Col>
    <Col xs={12} sm={10} md={5} lg={4}>

    
      <Card className="shadow mb-4">
        <Card.Header className="text-center fs-5 fw-bold">Sol·licitud Préstec</Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmitP}>
            <Form.Group controlId="formBasicEmail2">
              <Form.Label>Correu electrònic</Form.Label>
              <Form.Control
                type="email"
                style={{ color: 'rgba(220, 107, 32, 1)' }} 
                placeholder="Introdueix e-mail de soci"
                value={emailP}
                onChange={(event) => {
                  setEmailP(event.target.value);
                  setEmailErrorP('');
                }}
                required
              />
              {emailErrorP && <div className="text-danger mt-2">{emailErrorP}</div>}
            </Form.Group>
            <div>              
              <Button className="custom-logout-btnS small-button" 
                       
                      type="submit">
                      Accés Obert a tots el socis
              </Button>
            </div>
          </Form>         
        </Card.Body>
      </Card>
    </Col>
  </Row>
</Container>


    </>
  );
};

export default JMLogin;
