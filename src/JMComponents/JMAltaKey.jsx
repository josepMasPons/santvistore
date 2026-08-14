// --- REVISAT VERSIO 6   10/03/2025  ---------------
import React, { useEffect, useState } from 'react';
import { Form, Button, Container, Row, Col, Card} from "react-bootstrap";
import "./JMAltaKey.css";
import { ref as refCar, listAll, getDownloadURL, uploadBytesResumable } from 'firebase/storage'; 
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {storageCar, db } from '../firebaseLoc'; 
import { LazyLoadImage } from 'react-lazy-load-image-component';
import JMHeader from "./JMHeader";
import { doc, updateDoc, 
          getDoc, setDoc,
          getDocs, collection, 
          query, orderBy, 
          limit  } from 'firebase/firestore'; 
import { deleteObject } from 'firebase/storage'; 
import { useNavigate } from 'react-router-dom';
import { CgNotes } from 'react-icons/cg';

export default function JMAltaKey() {
  const navigate=useNavigate();
  const [data, setData] = useState([]);   
  const [file, setFile] = useState(null);
  const [media, setMedia] = useState({grup1: {fotos: []}});
  const [urlw, setUrlw] = useState('');  
  const [passNom,   setPassNom]  = useState(localStorage.getItem('PassNom'));
  const [alta, setAlta] = useState(0);
  const [modificacio, setModificacio] = useState(0); 
  const [xclase, setXclase] = useState('');
  const [mcodi, setMcodi] = useState('');
  const [xcodi, setXcodi] = useState('');
  const [xmail, setXmail] = useState('');  
  const [xnotes, setXnotes] = useState('');  
  const [xpassword, setXpassword] = useState('');
  const [xcontra, setXcontra] = useState('');  
  const [ccontra, setCcontra] = useState('');   

  const [xroba, setXroba] = useState('No');  
  const [xmobiliari, setXmobiliari] = useState('No');  
  const [xtecnics, setXtecnics] = useState('No');  
  const [xtaller, setXtaller] = useState('No');
  const [xvaris, setXvaris] = useState('No');
  const [xadmin, setXadmin] = useState('No'); 
  const [xusu, setXusu] = useState('No');

  const [emailError, setEmailError] = useState("");
  const [elements, setElements] = useState([]);
 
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
       }
     };
     fetchData();
     
  }, [modificacio, alta]);

  useEffect(() => {
      const fetchAllMediaI = async () => {
        try {
          const colRef = collection(db, 'SantviStoreK');
          const q = query(colRef, orderBy("codi", 'desc'), limit(1));
          const querySnapshot = await getDocs(q);
    
          let lastC00 = 0;
          querySnapshot.forEach((doc) => {
            lastC00 = doc.data().codi;
          });
    
          // Incrementar l'últim valor de c00 i actualitzar l'estat
          setMcodi(lastC00 + 1);
          console.log('num. posible alta - '+ (lastC00 + 1))    
        } catch (error) {
          console.error('Error en obtenir l\'últim c00:', error);
        }
      };    
      fetchAllMediaI(); 
      const anularReturn = (event) => {
         event.preventDefault();
         if (window.history.state && 
             window.history.state.preventExit) {
              navigate(0);
          }
      } 
      window.history.pushState({preventExit: true},'');
      window.addEventListener('popstate',anularReturn);
      return () => {
         window.removeEventListener('popstate',anularReturn);
         window.history.replaceState(null,'');
      }
  }, [navigate]);
  const validateEmail = (valor) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(valor);
  };
  const checkIfEmailExists = (xmail) => {
    return data.some(item => item.mail === xmail);
  };
  const Validar = (event) => { 
    event.preventDefault();   
    setModificacio(0);
    setAlta(0);
  
    console.log('Entrat e-mail - ' + xmail);
    
    if (validateEmail(xmail)) {
      const userExists = checkIfEmailExists(xmail);      
      if (userExists) {
        const userData = data.find(item => item.mail === xmail);
        if (userData) {
          const user = {
            xmail: userData.mail,
            xcodi: userData.codi,
            xnotes: userData.notes, 
            xclase: userData.clase,
            xpassword: userData.password,
            xcontra: userData.contra
          };
          console.log('Usuari trobat - ' + user.xmail + ' - ' + 
                      user.xnotes + '  - ' + user.xclase);

          setXcontra(user.xcontra);
          setCcontra(user.xcontra);
          setXmail(user.xmail);
          setXcodi(user.xcodi);
          setXclase(user.xclase);
          setXnotes(user.xnotes);
          setXpassword(user.xpassword.padEnd(15,0).substring(0,15));
          console.log('com queda la password - '+ user.xpassword.padEnd(15,0).substring(0,15))
          if (user.xpassword.charAt(0) === 'X') {setXroba('Si')};
          if (user.xpassword.charAt(1) === 'X') {setXmobiliari('Si')};
          if (user.xpassword.charAt(2) === 'X') {setXtecnics('Si')};
          if (user.xpassword.charAt(3) === 'X') {setXtaller('Si')};
          if (user.xpassword.charAt(4) === 'X') {setXvaris('Si')};
          if (user.xpassword.charAt(11) === 'X') {setXadmin('Si')};
          if (user.xpassword.charAt(12) === 'X') {setXusu('Si')};
          setModificacio(1);
      
        }
      } else {        
          setXcodi(mcodi);
          inicialitzar(); 
          setAlta(1);
        //setEmailError('E-mail desconegut');
      }
    } else {
      setEmailError('El correu no és vàlid');
    }
      
  };
  
  const grups = [media.grup1];
  
  const inicialitzar = () => { 
    setXclase('');
    setXnotes('');
    setXpassword('000000000000000');
    setXroba('No');
    setXmobiliari('No');
    setXtecnics('No');
    setXtaller('No');
    setXvaris('No');
    setXadmin('No');
    setXusu('No');
    setXcontra('');
   
   };
  const canviCodi = (event) => {
     
  }; 
  const canviClase = (event) => {
    setXclase(event.target.value); 
  }; 
    
  const canviNotes = (event) => {
    setXnotes(event.target.value); 
  };
  const canviPaswword = (event) => {
    setXpassword(event.target.value); 
  };
  const canviRoba = (event) => {
    setXroba(event.target.value);    
    setXpassword((prevPassword) => {
      let camp = '1'; 
      if (event.target.value === 'Si') {
        camp = 'X';
      }      
      return prevPassword.substring(0,0) + camp + prevPassword.substring(1);
    });
  };
  
  const canviMobiliari = (event) => {
    setXmobiliari(event.target.value); 
    setXpassword((prevPassword) => {
      let camp = '1'; 
      if (event.target.value === 'Si') {
        camp = 'X';
      }      
      return prevPassword.substring(0,1) + camp + prevPassword.substring(2);
    });
  };
  const canviTecnics = (event) => {
    setXtecnics(event.target.value); 
    setXpassword((prevPassword) => {
      let camp = '1'; 
      if (event.target.value === 'Si') {
        camp = 'X';
      }      
      return prevPassword.substring(0,2) + camp + prevPassword.substring(3);
    });
  };
  const canviTaller = (event) => {
    setXtaller(event.target.value); 
    setXpassword((prevPassword) => {
      let camp = '1'; 
      if (event.target.value === 'Si') {
        camp = 'X';
      }      
      return prevPassword.substring(0,3) + camp + prevPassword.substring(4);
    });
  };
  const canviVaris = (event) => {
    setXvaris(event.target.value); 
    setXpassword((prevPassword) => {
      let camp = '1'; 
      if (event.target.value === 'Si') {
        camp = 'X';
      }      
      return prevPassword.substring(0,4) + camp + prevPassword.substring(5);
    });
  };
  const canviContra = (e) => {
  const checked = e.target.checked;

  if (checked) {
    setXcontra("");    
  } else {
    setXcontra(ccontra);
  }

};

 
  const canviAdmin = (event) => {
    setXadmin(event.target.value);   
    setXpassword((prevPassword) => {
      let camp = '1'; 
      let camp2 = prevPassword.charAt(11);       
      if (event.target.value === 'Si') {
        camp = 'X';
        camp2 = 'X';
      }   
      return prevPassword.substring(0,11) + camp + prevPassword.substring(12,12) + camp2 + prevPassword.substring(13);
    });  
  };
  const canviUsu = (event) => {
    setXusu(event.target.value); 
    setXpassword((prevPassword) => {
      let camp = '1'; 
      if (event.target.value === 'Si') {
        camp = 'X';
      }      
      return prevPassword.substring(0,12) + camp + prevPassword.substring(13);
    });
  };
  const modiDoc = async () => {
    const docRef = doc(db, 'SantviStoreK', 'santviSK_'+ xcodi);  
        try {
          await updateDoc(docRef, {
            codi : xcodi,
            clase: xclase,
            notes: xnotes,
            password: xpassword,
            contra: xcontra           
          });         
          if (xpassword.charAt(0) === 'X') {setXroba('Si')};
          if (xpassword.charAt(1) === 'X') {setXmobiliari('Si')};
          if (xpassword.charAt(2) === 'X') {setXtecnics('Si')};
          if (xpassword.charAt(3) === 'X') {setXtaller('Si')};
          if (xpassword.charAt(4) === 'X') {setXvaris('Si')};
          if (xpassword.charAt(11) === 'X') {setXadmin('Si')};
          if (xpassword.charAt(12) === 'X') {setXusu('Si')};
         
          setModificacio(0);
          console.log('actualització  correcta.');
        } catch (error) {
          console.error('Error en actualització: ', error);
        }   
  };
  const altaDoc = async () => {
    const docRef = doc(db, 'SantviStoreK', 'santviSK_' + xcodi);
    try {
    // Verificar si el document ja existeix
    const docSnapshot = await getDoc(docRef);
    if (docSnapshot.exists()) {
      console.error('El document ja existeix.');
      return;
    }
    console.log('com queda la password (ALTA) - '+ xpassword.padEnd(15,0).substring(0,15))
    await setDoc(docRef, {
      clase:    xclase,
      codi:     xcodi,  
      mail:     xmail,               
      notes:    xnotes, 
      password: xpassword.padEnd(15,0).substring(0,15)     
    });
    setAlta(0);
    console.log('Document creat correctament.' + localStorage.getItem('M_ident2'));
    } catch (error) {
    console.error('Error en crear el document:', error);
    }
  };
  
  return ( 
    <>    
     <JMHeader />    
     <div>
     <div className="inventari-requadre">
                <span className="brand-title2">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                Gestió de Permisos
                </span>
     </div>
     <Container className="mt-4">
       <Row className="justify-content-center">
         <Col md={6}>
           <Card>
             <Card.Body>
         
     <Container className="mt-4">
      <Row className="justify-content-center">    
        <Col xs={12} md={10} lg={8}>   
          <Card>
            <Card.Body>
              <Form onSubmit={Validar}>
                <Form.Group controlId="formBasicEmail">
                  <Form.Label>Correu electrònic a crear o modificar</Form.Label>
                    <Form.Control
                       type="email"
                        placeholder="Introdueix e-mail"
                        value={xmail}
                        onChange={(event) => {
                          setXmail(event.target.value);
                          setEmailError('');
                        }}
                          required
                      />
                     {emailError && <div className="text-danger mt-2">{emailError}</div>}
                </Form.Group>
                <div className="d-flex justify-content-center mt-3">
                       <Button className="mb-2"
                               variant="primary"
                               size= 'sm'
                               type="submit">
                              Accedir
                       </Button>
                </div>        
                   
              
              </Form>
            </Card.Body>
          </Card>
        </Col>
       </Row>
       </Container>
       <div className="P03-cap2 ">
         <div className="P03-lin1">
            <span>
                  Codi : {xcodi}
            </span>            
         </div>
        </div> 
        <div className="P03-cap2">    
          <div className="contenidor-flex">
            <div className="nom-text-radios">Clase :</div>                 
                         <textarea
                          className="Icustom-textarea"
                          value={xclase}
                          onChange={canviClase}                         
                          rows="1"
                         />
                      <br />
                    </div>
                    <div className="contenidor-flex">
                      <div className="nom-text-radios">Nom :</div>                   
                         <textarea
                           className="Icustom-textarea"
                           value={xnotes}
                           onChange={canviNotes}
                           rows="1"
                         />
                        <br />
                   </div>
                   <div className="P03-cap2 ">
                    <div className="P03-lin1">
                    <div className='contenidor-principalK'>
                      <div className="contenidor-flex-radios">
                      <div className="nom-text-radios">Accés Vestuari</div>     
                      <div className="Icustom-radios">
                         <label>
                           <input
                              type="radio"                             
                              value='Si'
                              checked={xroba === "Si"}
                              onChange={canviRoba}
                           />
                              Sí
                         </label>                         
                         <label>
                            <input
                              type="radio"                              
                              value='No'
                              checked={xroba === "No"}
                              onChange={canviRoba}
                            />
                               No
                         </label>
                      </div>
                    </div>
                  
                    <div className="contenidor-flex-radios">
                      <div className="nom-text-radios"> Accés a Mobiliari</div>     
                      <div className="Icustom-radios">
                         <label>
                           <input
                              type="radio"                            
                              value="Si"
                              checked={xmobiliari === "Si"}
                              onChange={canviMobiliari}
                           />
                              Sí
                         </label>
                         <label>
                            <input
                              type="radio"                              
                              value="No"
                              checked={xmobiliari === "No"}
                              onChange={canviMobiliari}
                            />
                               No
                         </label>
                      </div>
                    </div>
                    <div className="contenidor-flex-radios">
                      <div className="nom-text-radios">Accés a Tècnics</div>     
                      <div className="Icustom-radios">
                         <label>
                           <input
                              type="radio"                            
                              value='Si'
                              checked={xtecnics === "Si"}
                              onChange={canviTecnics}
                           />
                              Sí
                         </label>
                         <label>
                            <input
                              type="radio"                              
                              value='No'
                              checked={xtecnics === "No"}
                              onChange={canviTecnics}
                            />
                               No
                         </label>
                      </div>
                    </div>                     
                    <div className="contenidor-flex-radios">
                      <div className="nom-text-radios">Accés a Taller</div>     
                      <div className="Icustom-radios">
                         <label>
                           <input
                              type="radio"                              
                              value="Si"
                              checked={xtaller === "Si"}
                              onChange={canviTaller}
                           />
                              Sí
                         </label>
                         <label>
                            <input
                              type="radio"                             
                              value='No'
                              checked={xtaller === "No"}
                              onChange={canviTaller}
                            />
                               No
                         </label>
                      </div>
                    </div>                     
                    <div className="contenidor-flex-radios">
                      <div className="nom-text-radios">Accés a Utillatge</div>     
                      <div className="Icustom-radios">
                         <label>
                           <input
                              type="radio"                              
                              value="Si"
                              checked={xvaris === "Si"}
                              onChange={canviVaris}
                           />
                              Sí
                         </label>
                         <label>
                            <input
                              type="radio"                             
                              value='No'
                              checked={xvaris === "No"}
                              onChange={canviVaris}
                            />
                               No
                         </label>
                      </div>
                    </div>
                    </div> 
                </div>
                </div>      
                <div className="P03-cap2 ">
                 <div className="P03-lin1">
                  <div className="contenidor-flex-radios">
                      <div className="nom-text-radios">Fer canvis i préstecs </div>     
                      <div className="Icustom-radios">
                         <label>
                           <input
                              type="radio"                            
                              value='Si'
                              checked={xusu === "Si"}
                              onChange={canviUsu}
                           />
                              Sí
                         </label>
                         <label>
                            <input
                              type="radio"                              
                              value='No'
                              checked={xusu === "No"}
                              onChange={canviUsu}
                            />
                               No
                         </label>
                      </div>
                    </div>
                    <div className="contenidor-flex-radios">
                      <div className="nom-text-radios">Administrador </div>     
                      <div className="Icustom-radios">
                         <label>
                           <input
                              type="radio"                              
                              value="Si"
                              checked={xadmin === "Si"}
                              onChange={canviAdmin}
                           />
                              Sí
                         </label>
                         <label>
                            <input
                              type="radio"                             
                              value='No'
                              checked={xadmin === "No"}
                              onChange={canviAdmin}
                            />
                               No
                         </label>
                      </div>
                    </div>
                   
                   <div className="contenidor-flex-radios">
                      <div className="nom-text-radios">Inici. Contrasenya </div>     
                      <div className="Icustom-radios">
                         <label>
                           <input
                               type="checkbox"                         
                             
                              checked={xcontra === ""}
                              onChange={canviContra}
                           />
                          
                         </label>
                         </div>
                    </div>
                   </div>   
                 </div>
                 </div> 
                 <br></br>                               
               <div className="d-flex gap-2 menys-espai">
                 <Button className="mb-2" 
                     variant="warning"
                     size='sm'
                     type='button'                                    
                     onClick={()=> navigate('/JMCos')}>
                         Enrere
                 </Button> 
                 <Button className="mb-2" 
                     variant="primary"
                     size='sm'
                     type='button'                                    
                     onClick={()=> navigate('/JMAltaKeyL')}>
                        Usuaris actius
                 </Button> 
                 {alta === 1 && (
                  <Button className="mb-2" 
                         variant="primary"
                         size='sm'
                         type='button'                                    
                         onClick={altaDoc}>
                            Confirma Alta
                  </Button> 
                 )}
                 {modificacio === 1 && (
                  <Button className="mb-2" 
                         variant="primary"
                         size='sm'
                         type='button'                                    
                         onClick={modiDoc}>
                         <i className="fas fa-sign-out-alt">
                         </i>  
                             Confirma Modificacions
                  </Button> 
                 )}              
                </div>                      
          </Card.Body>
        </Card>
      </Col>
    </Row>
  </Container>
  </div>
 </>
 );
};
   