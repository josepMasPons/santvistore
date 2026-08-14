// 
import React, { useEffect, useState } from 'react';
import { Form, Button, Container, Row, Col, Card} from "react-bootstrap";
import "./Generic04.css";
import { ref as refCar, listAll, getDownloadURL, uploadBytesResumable } from 'firebase/storage'; 
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {storageCar, db } from '../firebaseLoc'; 
import { LazyLoadImage } from 'react-lazy-load-image-component';
import JMHeader from "./JMHeader";
import { useNavigate } from "react-router-dom";
import { doc, updateDoc, deleteDoc,
          getDoc, setDoc,
          getDocs, collection, 
          query, orderBy, writeBatch,
          limit  } from 'firebase/firestore'; 
 
export default function JMPrestecM() {
  const navigate=useNavigate();
  const [media, setMedia] = useState({grup1: {fotos: []}});
  const [index, setIndex] = useState(0);
  const [siretorn, setSiretorn] = useState('Retorn Préstec');
  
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
  const [misaE, setMisaE] = useState(false);
  const dataIni = new Date();
  const anyI = dataIni.getFullYear();
  const mesI = String(dataIni.getMonth() + 1).padStart(2, '0'); 
  const diaI = String(dataIni.getDate()).padStart(2, '0');
  const hora = String(dataIni.getHours()).padStart(2, '0');
  const minuts = String(dataIni.getMinutes()).padStart(2, '0'); 
  const dataI2 = `Sol.licitat per : ${localStorage.getItem('PassNom')} el ${diaI}/${mesI}/${anyI} a les ${hora}:${minuts} `;
  const dataI = `${diaI}/${mesI}/${anyI}`;
  const dataF = new Date(dataIni);
  dataF.setDate(dataF.getDate() + 90);

  const anyF = dataF.getFullYear();
  const mesF = String(dataF.getMonth() + 1).padStart(2, '0');
  const diaF = String(dataF.getDate()).padStart(2, '0');

  const dataIF = `${diaF}/${mesF}/${anyF}`;
//  const DiferD = Math.round((dataIF - dataI) / (1000 * 60 * 60 * 24));
  const [DiferD, setDiferD] =  useState('(90 dies)');
  const [c00, setC00]     = useState(localStorage.getItem('M000'));  
  const [c01, setC01]     = useState(localStorage.getItem('M001'));
  const [c02, setC02]     = useState(localStorage.getItem('M002'));
  const [c03, setC03]     = useState(localStorage.getItem('M003'));
  const [c04, setC04]     = useState(localStorage.getItem('M004'));
  const [c05, setC05]     = useState(localStorage.getItem('M005'));
  const [c06, setC06]     = useState(localStorage.getItem('M006'));
  const [c07, setC07]     = useState(localStorage.getItem('M007'));
  const [c08, setC08]     = useState(localStorage.getItem('M008'));
  const [c09, setC09]     = useState(localStorage.getItem('M009'));
  const [c10, setC10]     = useState(localStorage.getItem('M010'));
  const [c11, setC11]     = useState(localStorage.getItem('M011'));
  const [c12, setC12]     = useState(localStorage.getItem('M012'));  
  const [c13, setC13]     = useState(localStorage.getItem('M013'));  
  const [c14, setC14]     = useState(localStorage.getItem('M014'));  
  const [c15, setC15]     = useState(localStorage.getItem('M015'));
  const [c16, setC16]     = useState(localStorage.getItem('M016'));
  const [c17, setC17]     = useState(localStorage.getItem('M017'));
  const [c18, setC18]     = useState(localStorage.getItem('M018'));
  
  const [p00, setP00]     = useState('0000');
  const [pB0, setPB0]     = useState(localStorage.getItem('M002'));
  const [p01, setP01]     = useState(localStorage.getItem('M001'));
  const [pB1, setPB1]     = useState(localStorage.getItem('M005'));
  const [p02, setP02]     = useState(dataI);
  const [p03, setP03]     = useState(dataIF);
  const [p04, setP04]     = useState('');
  const [p05, setP05]     = useState('');
  const [p06, setP06]     = useState(localStorage.getItem('PassMailP'));
  const [p07, setP07]     = useState('');
  const [pB7, setPB7]     = useState('');
  const [p08, setP08]     = useState(localStorage.getItem('PassNom'));
  const [p09, setP09]     = useState('');
  const [p10, setP10]     = useState('S');
  const [p11, setP11]     = useState('');
  const [p12, setP12]     = useState('');
  const [p20, setP20]     = useState(localStorage.getItem('M006'));
  const [p25, setP25]     = useState(dataI2);
  const [p26, setP26]     = useState('');
  const [p27, setP27]     = useState('');
 
  const [elements, setElements] = useState([]); 

  const fetchMedia = async (refPath) => {
    const normaPath = refPath;
    const storageRef = refCar(storageCar, normaPath);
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
  useEffect(() => {
    const obtenirPrimer = async () => {
      try {
        const linksCollection = collection(db, 'SantviPres');      
        const ultimRegistreQuery = 
              query(linksCollection,orderBy('p00_codi', 'desc'),
              limit(1)
              );
        const querySnapshot = await getDocs(ultimRegistreQuery);
        const ultimRegistre = querySnapshot.docs[0];      
        //const primerRegistre = query(linksCollection, limit(1));
        //const querySnapshot = await getDocs(primerRegistre);
        if (!querySnapshot.empty) {
          const ultimDoc = querySnapshot.docs[0];
          const linksData = {
              p00_codi: ultimDoc.data().p00_codi,
            };             
          const x = parseInt(ultimDoc.data().p00_codi);
          const y = x + 10;
          const yFormatted = y.toString().padStart(4, '0');
          setP00(yFormatted);
          //console.log('solicitut numero :' + yFormatted);
        } else {
            console.log('Sense registres inicials');
          }
        } catch (error) {
            console.log('ERROR en registres inicials');            
        }
      }; 
      obtenirPrimer();
    }, []); 
  useEffect(() => {    
    const fetchAllMedia = async () => {
      const grup1Path = `santviStore/${localStorage.getItem('M_ident')}/${pB0}-${p01}`;
      const grup1 = await fetchMedia(grup1Path);
      setC16({ grup1});     
    };
    fetchAllMedia(); 
  }, [c13,c14,c15]); 
  useEffect(() => {      
    const anularReturn = (event) => {
      event.preventDefault();
       if (window.history.state && window.history.state.preventExit) {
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
 
const canviP02 = (event) => {
  //setP02(event.target.value); 
}; 

const canviP03 = (e) => {
  
  //setMisaE(false);
  const valor = e.target.value;
  setP03(valor);
  if (valor.length === 10) {
    const regex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    if (!regex.test(valor)) {
      alert('Format de data incorrecte. Usa dd/mm/yyyy');
    }  
  }
  setDiferD('');
}
const canviP20 = (event) => {
  const inputValue = event.target.value;
  const inputNumber = Number(inputValue);
  const c06Number = Number(c06)
  
  if (!isNaN(inputNumber) && inputNumber <= c06Number) {
    setP20(inputValue); 
  } else {
    setP20('1');  
    //console.warn("El valor ha de ser un número menor que c06");
  }
};
  
const canviP06 = (event) => {
  setP06(event.target.value); 
}; 
const canviP07 = (event) => {
  setMisaE(false);
  setP07(event.target.value); 
}; 
const canviPB7 = (event) => {
  setPB7(event.target.value); 
}; 
const canviP08 = (event) => {
  setP08(event.target.value); 
}; 
const canviP09 = (event) => {
  setP09(event.target.value); 
}; 
const canviP25 = (event) => {
  setP25(event.target.value); 
}; 
const gravCanvis = async () => {
    if (p07 === '' ) {
       setMisaE(true);
      return;
    }
    const docRef = doc(db, 'SantviPres', 'SantviPres_'+p00);
     
    try {
       const docSnapshot = await getDoc(docRef);
       if (docSnapshot.exists()) {
          console.error('El document ja existeix.',c00);
          return;
        }
       
      await setDoc(docRef, {
      
      p00_codi:    p00  || "",
      pB0_tipus:   pB0  || "",               
      p01_numero:  p01  || "", 
      p02_inici:   p02  || "",
      p03_final:   p03  || "",
      p04_real:    p04  || "",
      p05_notes:   p05  || "",
      p06_clase:   p06  || "",
      p07_DNI:     p07  || "",
      pB7_soci:    pB7  || "",
      p08_nom:     p08  || "",
      p09_observ:  p09  || "",
      p10_situacio: p10 || "",
      p11_diposit: p11  || "",
      p12_reclam:  p12  || "",
      p20_unitats:  p20  || "",
      p25_solic:  p25  || "",
      p26_prestec: p26 || "",
      p27_historic: p27  || ""     
    });
  
  } catch (error) {
    console.error('Error al modificar el document santviPres:', error);
  }
  const docRefS = doc(db, 'SantviStore', 'santviStore_'+c01);
    try {
      await updateDoc(docRefS, {
     // c18_l5:  passMail  || "",  
     // c18_l6:  dataI2  || "",        
      c18_l4:  p10  || ""     
    });
  
  } catch (error) {
    console.error('Error al modificar el document santvistore:', error);
  }
  navigate('/Generic04');
};

const imatge = { src: c16, alt: 'Una imatge' };

return (
    <>
    <JMHeader/>
    <div>
      <div className="P04R0">
        <span className="brand-title204R0">                  
                Inventari: {tipus1}
        </span>
        <span  className="brand-title204R0" 
               style={{ backgroundColor: '#f0f0f0' }}>
              Sol.licitud de Préstec
        </span>
      </div>
   
        <Container className="mt-1">
          <Row className="justify-content-center">
           <Col md={6}>
            <Card>
              <Card.Body>
              <div className='P03-cap2'>
                 <div className='P03-lin1'>
                     Sol.licitud num:&nbsp; <strong>{p00}</strong>
                     <br></br>
                     Peça en préstec:&nbsp; <strong>{p01} - {c05}</strong>
                  <div className="M4thumbnail-container">
                    {elements.map((element, idx) => (
                        <LazyLoadImage
                          key={idx}
                          src={element.url}
                           className="M4thumbnail-imageV"
                                                          
                           alt={`Miniatura ${idx}`}
                           effect="blur"
                        />
                  ))}
                 </div>
               </div>                  
               </div>     
              <div className='P03-cap2P'>
                <div className='P03-lin1'>
                  <div className="contenidor-flexAR">
                    <label className="nom-textAR" >Nom

                    </label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={p08}
                            onChange={canviP08}
                            rows="1"
                        />
                  </div>
                  <div className="contenidor-flexAR">
                      <label className="nom-textAR" >Telèfon</label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={p07}
                            onChange={canviP07}
                            rows="1"
                       />
                  </div>
                   {(misaE === true) && (
                   <div style={{ backgroundColor: '#ffeeba', padding: '15px', border: '1px solid #f0ad4e', borderRadius: '5px' }}>
               Falta introduir número telèfon
                  </div> 
              )}
                  <div className="contenidor-flexAR">
                      <label className="nom-textAR" >E-mail</label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={p06}
                            onChange={canviP06}
                            rows="1"
                        />
                  </div>
                     <div className="contenidor-flexAR">
                      <label className="nom-textAR">Num.Soci</label>
                      <textarea                       
                          className="Icustom-textareaAR"
                            value={pB7}
                            onChange={canviPB7}
                            rows="1"
                        />
                  </div>
                    <div className="contenidor-flexAR">
                      <label className="nom-textAR" >Inici</label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={p02}
                            onChange={canviP02}
                            rows="1"
                        />
                    </div>
                    <div className="contenidor-flexAR">
                      <label className="nom-textAR" >Final</label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={p03}
                            onChange={canviP03}
                            placeholder="dd/mm/yyyy"
                            rows="1"
                        />
                        <div className="Icustom-textareaAR">{DiferD}</div>
                    </div>
                   
                    <div className="contenidor-flexAR">
                      <label className="nom-textAR">Unitats</label>
                      <textarea                       
                          className="Icustom-textareaAR"
                            value={p20}
                            onChange={canviP20}
                            rows="1"
                        />
                    
                    </div>
               
                  <div className="contenidor-flexAR">
                      <label className="nom-textAR" >Observ. </label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={p09}
                            onChange={canviP09}
                            rows="1"
                        />
                  </div>
                     <div className="contenidor-flexAR">
                      <label className="nom-textAR" > </label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={p25}
                            onChange={canviP25}
                            rows="1"
                        />
                  </div>          
                </div> 
              </div>   
              
              <div> </div>
              <div className="d-flex gap-3">            
               <Button className="mb-2" 
                           variant="warning"
                           size='sm'
                           type='submit'
                          onClick={()=> navigate('/Generic04')}>
                        Enrere
               </Button> 
              {/*(password.charAt(12) ===  'X')  &&*/}
              { (c10 != 'H')                    && (               
               <Button className="mb-2" 
                          variant='primary'
                          size='sm'                          
                           type='submit'
                          onClick={gravCanvis}>
                        Gravar Sol.licitud
                </Button>
               )};  
            </div>           
             </Card.Body>          
            </Card>
          </Col>
        </Row>
    </Container>      
   
      </div>      
    </>     
  );
}
