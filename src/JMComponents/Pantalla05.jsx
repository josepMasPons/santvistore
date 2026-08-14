// --- REVISAT VERSIO 6   10/03/2025  ---------------
import React, { useEffect, useState } from 'react';
import { Form, Button, Container, Row, Col, Card} from "react-bootstrap";
import "./Pantalla05.css";
import { ref as refCar, listAll, getDownloadURL, uploadBytesResumable } from 'firebase/storage'; 
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {storageCar, db } from '../firebaseLoc'; 
import { LazyLoadImage } from 'react-lazy-load-image-component';
import JMHeader from "./JMHeader";
import { useNavigate } from "react-router-dom";
 
export default function Pantalla05() {
  const navigate=useNavigate();
  const [showPantalla01, setShowPantalla01] = useState(0);
  const [media, setMedia] = useState({grup1: {fotos: []}});const [index, setIndex] = useState(0);
   const [sipendent, setSipendent] = useState(false); 
  const [urlw, setUrlw] = useState('');
  const [tipus1, setTipus1] = useState(localStorage.getItem('M_ident'));
  const [tipus2, setTipus2] = useState(localStorage.getItem('M_ident2')); 
  const [passNom,   setPassNom]  = useState(localStorage.getItem('PassNom'));
  const [password,   setPassword]  = useState(localStorage.getItem('PassWord'));
  const [passMail,  setPassMail] = useState(localStorage.getItem('PassMail'));
  const [prestecx, setPrestecx] = useState(localStorage.getItem(''));
  const [prestec, setPrestec] = useState(localStorage.getItem('Prestec'));
  let c00_codi = localStorage.getItem('M000');
  let c01 = localStorage.getItem('M001');
  let c02 = localStorage.getItem('M002');
  let c03 = localStorage.getItem('M003');
  let c04 = localStorage.getItem('M004');
  let c05 = localStorage.getItem('M005');
  let c06 = localStorage.getItem('M006');
  let c07 = localStorage.getItem('M007');
  let c08 = localStorage.getItem('M008');
  let c09 = localStorage.getItem('M009');
  let c10 = localStorage.getItem('M010');
  let c11 = localStorage.getItem('M011');
  let c12 = localStorage.getItem('M012');
  let c13 = localStorage.getItem('M013');
  let c14 = localStorage.getItem('M014');
  let c15 = localStorage.getItem('M015');
  let c16 = localStorage.getItem('M016');
  let c17 = localStorage.getItem('M017');
  let c18 = localStorage.getItem('M018');
  let c19 = localStorage.getItem('M019');  
 
  /*   IDENTIFICADOR =
  ' c00',   = codi      
  ' c01',   = nom 
  ' c02',   = RMV 
  ' c03',   = grup  
  ' c05',   = descrip  
  ' c06',   = quant    
  ' c07',   = mides  
  ' c08',   = HDN  
  ' c09',   = color   
  ' c10',   = ubic   
  ' c11',   = obra   
  ' c12',   = notes   
  ' c13',   = data   
  ' c14',   = usu   
  ' c15',   = l1   
  ' c16',   = l2   
  ' c17',   = l3   
  ' c18',   = l4   
  ' c19',   = final   
  'M_ident' = 'M'               
    */
  const [primer, setPrimer] = useState(null);
  const [elements, setElements] = useState([]);
  const [novesNotes, setNovesNotes] = useState(c12);
  const fetchMedia = async (refPath) => {
    const normaPath = refPath;
    // const normaPath = refPath.toLowerCase().trim();
    const storageRef = refCar(storageCar, normaPath);
    //console.log('normaPath - '+ normaPath);
    try {
      const resultat = await listAll(storageRef);
      const elements = await Promise.all(
        resultat.items.map(async (itemRef) => {
          try {
            const url = await getDownloadURL(itemRef);
            const ext = itemRef.name.split('.').pop().toLowerCase();
            return { url: url, name: itemRef.name, type: ext };
            
          } catch (error) {
            console.error('Error en obtenir l\'URL de descàrrega per a l\'ítem:', itemRef, error);
            return null;  }
        })
      );
      setElements(elements);
      const filteredUrls = elements.filter(item => item !== null);
      const fotos = filteredUrls.filter(item => 
        item.name.toLowerCase().endsWith('.jpg') ||
        item.name.toLowerCase().endsWith('.jpeg') ||
        item.name.toLowerCase().endsWith('.png')  ||
        item.name.toLowerCase().endsWith('.pdf') 
      );
      return { fotos};
    } catch (error) {
      console.error("Error en obtenir l'URL de descàrrega:", error);
      return { fotos: []};
    }
  };
  const togglePantallaCompleta = () => {     
    setShowPantalla01(8);  
  };
   useEffect(() => {
      setSipendent(c16.toLowerCase().includes("pendent"));
      if(c18=== "P") {
        setPrestecx('  -  ** en préstec **')
      }
    }, [c16,c18]);   

  useEffect(() => {
    const fetchAllMedia = async () => {
      const grup1Path = `santviStore/${localStorage.getItem('M_ident')}/${c02}-${c01}`;
      const grup1 = await fetchMedia(grup1Path);
      setMedia({ grup1});
      //console.log('grup 1 '+ grup1Path);
    };
    fetchAllMedia();  

    //************************************** 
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
    //************************************************ 
    
  }, [navigate]); 
 
  const grups = [media.grup1];
  const handleThumbnailClick = (selectedIndex) => {
    handleSelect(selectedIndex);
    setShowPantalla01(2);    
  };
  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
    setUrlw(elements[selectedIndex].url);
    
    const selectedType = elements[selectedIndex].type;
   };
  return (
    <>
    <JMHeader/>
    <div className="inventari-requadre">
                <span className="brand-title2">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                Inventari: {tipus1}
                </span>
              </div>
    <div>
       {(showPantalla01 === 0 ||  showPantalla01 === 8) && (
        <Container className="mt-5">
        < Row className="justify-content-center">
           <Col md={6}>
            <Card>
              <div className="mt-2">
                  <h2 className="SvTitulo brand-title">{c05} {prestecx}</h2>
              </div>
              <Card.Body>
         
            
                <div className='P03-cap2'>
                  <div className='P03-lin1'> 
                    Grup - : {c03} <br/>
                    SubGrup: {c04}
                  </div>
                </div>            
                <div className='P03-cap2'>
                  <div className='P03-lin1'> 
                    Unitats : {c06} <br/>
                    Mides : {c07} <br/> 
                    Color  : {c09} <br/> 
                    Notes  : {c12} <br/>
                  </div>
                </div>
                <div className='P03-cap2'>
                  <div className='P03-lin1'> 
                    Utilitzat en les obres  : {c11} <br/>
                    {c18 != 'A' && (
                      <>
                       Ubicació : &nbsp; <strong>{c10}</strong> <br/>
                       </> 
                    )}   
                      {c18 === 'A' && (
                      <>
                       Situació : &nbsp; <strong>{'**** En Préstec ***'}</strong> <br/>               
                       </>
                      )}
                     
                  </div>
                </div>
              <div className="M4thumbnail-container"> </div>
              <div className="d-flex gap-3">            
               <Button className="mb-2" 
                           variant="warning"
                           size='sm'
                           type='submit'
                           onClick={()=> {
                            if(prestec === 'S') {
                            navigate('/Generic04P')
                            } else {
                            navigate('/Generic04')
                          }}}>
                             Enrere
               </Button>
              {password.charAt(12) ==  'X' &&
               c10 != 'A'   && (
                 <Button className="mb-2" 
                           variant="primary"
                           size='sm'
                           type='submit'
                          onClick={()=> navigate('/Pantalla05M')}>
                        Modificar
                   </Button>
              )}  
              </div>
              <div className="M4thumbnail-container">
                  {elements.map((element, idx) => (
                    <LazyLoadImage
                     key={idx}
                     src={element.url}
                     className="M4thumbnail-image"
                     onClick={() => handleThumbnailClick(idx)}                
                     alt={`Miniatura ${idx}`}
                     effect="blur"
                    />
                  ))}
              </div>  
              </Card.Body>          
            </Card>
          </Col>
        </Row>
    </Container>      
        )}

        {showPantalla01 === 2 && (
          <div>             
                <img
                  src={urlw}
                  className="M4imatge-a-pantalla-completa"
                  onClick={togglePantallaCompleta}
                />           
          </div>
        )}
      
      </div>      
    </>     
  );
}
