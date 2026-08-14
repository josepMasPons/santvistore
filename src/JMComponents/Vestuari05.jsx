 
// *********ESPECIFIC PER ROBA **********************
import React, { useRef, useEffect, useState } from "react";

import { findAllByTestId } from '@testing-library/react';
import {exportarPDF} from '../Backups/ExportarPDF';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
 
import { Form, Button, Container, Row, Col, Card} from "react-bootstrap";
import "./Pantalla05.css";
import { ref as refCar, listAll, getDownloadURL, uploadBytesResumable } from 'firebase/storage'; 
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {storageCar, db } from '../firebaseLoc'; 
import { LazyLoadImage } from 'react-lazy-load-image-component';
import JMHeader from "./JMHeader";
import { useNavigate } from "react-router-dom";

 
export default function Vestuari05() {
  const navigate=useNavigate();
  const pdfRef = useRef();
  const [loading, setLoading] = useState(true);
  const [imatgesOK, setImatgesOK] = useState(true);
  const [progress, setProgress] = useState(0);

  const exportar_a_PDF = async () => {
        let Informe = 'Informe 01'
        const nom = window.prompt(
            "Introdueix el nom del fitxer PDF:",
              Informe
            );
        if (nom === null) return;

        const nomFinal = (nom.trim() || "Informe")
            .replace(/[<>:"/\\|?* ]+/g, "_");

      setLoading(true);
      let progressx = 0;
      const interval = setInterval(() => {
          progressx = Math.min(progressx + 1, 90);
          setProgress(progressx);
      }, 25);  // ajustar com mesnys  mes temps 
      await new Promise(resolve => setTimeout(resolve, 3000));
      exportarPDF(pdfRef.current, nomFinal);
      clearInterval(interval);
      setProgress(100);
      setLoading(false);
  };

  const [showPantalla01, setShowPantalla01] = useState(0);
  const [media, setMedia] = useState({grup1: {fotos: []}});const [index, setIndex] = useState(0);
  const [sipendent, setSipendent] = useState(false);
  
  const [urlw, setUrlw] = useState('');
  const [tipus1, setTipus1] = useState(localStorage.getItem('M_ident'));
  const [tipus2, setTipus2] = useState(localStorage.getItem('M_ident2')); 
  const [passNom,   setPassNom]  = useState(localStorage.getItem('PassNom'));
  const [password,   setPassword]  = useState(localStorage.getItem('PassWord'));
  const [passMail,  setPassMail] = useState(localStorage.getItem('PassMail'));
  const [isOpenX, setIsOpenX] = useState(false);
  const [selectedX, setSelectedX] = useState('');
  const [memoryL, setMemoryL] = useState(localStorage.getItem('MemVLletra')); 
  const [memoryN, setMemoryN] = useState(localStorage.getItem('MemVNom'));
  const [prestec, setPrestec] = useState(localStorage.getItem('Prestec'));
  let c00 = localStorage.getItem('M000');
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
  let c15 = localStorage.getItem('M015');
  let c16 = localStorage.getItem('M016');
  let c17 = localStorage.getItem('M017'); 
  let c18 = localStorage.getItem('M018'); 
  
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
    //console.log(elements[selectedIndex].url);
    setUrlw(elements[selectedIndex].url);
    
    const selectedType = elements[selectedIndex].type;
   };
   const toggleMenuX = () => {
    setIsOpenX(!isOpenX);
} 
   const DmenuX = (optionX) => {
    setSelectedX(optionX);
    setIsOpenX(false);
    
   let lletra = '';
   if(optionX === 'Talla')     {lletra= c07}
   if(optionX === 'Elegància') {lletra= c04}
   if(optionX === 'Ambient')   {lletra= c17}
   if(optionX === 'Gènere')    {lletra= c08}
   if(optionX === 'Color')     {lletra= c09}
   if(optionX === 'Dibuix')    {lletra= c15}
   if(optionX === 'Ubicació')  {lletra= c10}
   if(optionX === 'Situació')  {lletra= c11}
   
   setMemoryL(lletra);
   setMemoryN(optionX);
   localStorage.setItem('MemVLletra', lletra); 
   localStorage.setItem('MemVNom', optionX); 
   //console.log('seleccionat MEMORITZACIO -'+optionX, ' - ' , lletra );
 
   }
    const modificar = () => {
    navigate('/Vestuari05M');
   };
   const solicitar = () => {
    navigate('/JMPrestecA');
   };
  return (
    <>
    <JMHeader/>
     
     <div className=" justify-content-center">
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
       <Button className="mb-2"
                                 disabled={!imatgesOK}  
                                 variant="success"
                                 size="sm"
                                 onClick={exportar_a_PDF}
                                 >
                                 Generar PDF
       </Button> 
       
       <div ref={pdfRef}> 
       <div className="P04R0">
        <span className="brand-title204R0">                  
                Inventari: {tipus1}
        </span>
     </div>
       {(showPantalla01 === 0 ||  showPantalla01 === 8) && (
        <Container className="mt-1">
        < Row className="justify-content-center">
           <Col md={6}>
            <Card>
              <Card.Body>
              <div className="mt-2">
                  <h2 className="SvTitulo">{c05}</h2> 
              </div>             
             
                <div className='P03-cap2'>
                  <div className='P03-lin1'> 
                    Codi  :&nbsp; <strong>{c00}</strong> <br/>
                    Tipus :&nbsp; <strong>{c03}</strong> <br/>
                    Gènere:&nbsp; <strong>{c08}</strong> <br/> 
                    Talla :&nbsp; <strong>{c07}</strong> <br/> 
                    Color :&nbsp; <strong>{c09}</strong> <br/>
                    Dibuix :&nbsp; <strong>{c15}</strong> <br/>
                    <br/>
                    Ambient :&nbsp; <strong>{c17}</strong>  <br/> 
                    elegància :&nbsp; <strong>{c04}</strong>  <br/> 
                   
                  </div>
                </div>            
                <div className='P03-cap2'>
                  {sipendent && ( 
                   <div className='P03-lin1'> 
                     Unitats :&nbsp; <strong>{c06}</strong> <br/>
                     Notes  : &nbsp; <strong>{c12}</strong> <br/>
                     <br></br>
                     <strong style={{ color: '#FF5733' }}>{c16}</strong> <br/>
                   </div>
                  )}
                  {(sipendent === false) && ( 
                   <div className='P03-lin1'> 
                     Unitats :&nbsp; <strong>{c06}</strong> <br/>
                     Notes  : &nbsp; <strong>{c12}</strong> <br/>
                     <br></br>
                     <strong style={{ color: 'green' }}>{c16}</strong> <br/>
                   </div>
                  )}
                </div>
                <div className='P03-cap2'>
                  
                   {(c18 != 'A' )&& ( 
                    <div className='P03-lin1'>
                     Ubicació actual :&nbsp; <strong>{c10}</strong> <br/>
                     Situació     :&nbsp; <strong>{c11}</strong> <br/> 
                     </div>
                   )}
                  
                   {c18 === 'A'  && ( 
                      <div className='P03-lin1'
                       style={{ backgroundColor: 'red', color: 'white', padding: '10px' }}
                      >
                      &nbsp; <strong>***** En Préstec *****</strong> <br/>                        
                       </div>
                   )}
                   {c18 === 'S'  && ( 
                      <div className='P03-lin1'
                       style={{ backgroundColor: 'red', color: 'white', padding: '10px' }}
                      >
                      &nbsp; <strong>** Solicitud de Préstec *****</strong> <br/>                        
                       </div>
                   )}
                  
                </div>
                {(password.charAt(12) ===  'X' &&
                  c18 != 'A') &&  (
                <>
                <div>
                  <div className='P03-lin1'> 
                  Mem. : {memoryN} - {memoryL}
                  </div>
                  <div className="menu05AR-item">
                 <button  
                      
                      type='submit'
                      onClick={toggleMenuX}>
                        Canvi ▼
                 </button>      
                  {isOpenX && (
                      <ul className="menu05AR-dropdown">
                        {["Gènere","Color","Dibuix","Talla","Elegància","Ambient","Ubicació","Situació"].map((optionX) => (
                        <li key={optionX} onClick={() => DmenuX(optionX)}>
                          {optionX}
                        </li>
                        ))}
                      </ul>
                    )}
                </div>
                </div>
                </>
               )}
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
               {/*(password.charAt(12) ===  'X' &&*/}
                {(c18 === '' || c18 === ' ' || c18 === 'H'
                             || c06 != '1' ) &&  (
                <>
               <Button className="mb-2" 
                           variant="primary"
                           size='sm'
                           type='submit'
                          onClick={()=> navigate('/JMPrestecA')}>
                         Sol.licitar Préstec
               </Button>
               </>
               )}
               {(password.charAt(12) ==  'X' &&
                 c18 != 'A')                 && (
                <>
                <Button className="mb-2" 
                           variant="primary"
                           size='sm'
                           type='submit'
                          onClick={modificar}>
                         Modificar
                </Button>
              </>
              )}  
              </div>
              <div className="M4thumbnail-container">
                  {elements.map((element, idx) => (
                    <LazyLoadImage
                     key={idx}
                     src={element.url}
                     className="M4thumbnail-imageV"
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
       </div>     
    </>     
  );
}
