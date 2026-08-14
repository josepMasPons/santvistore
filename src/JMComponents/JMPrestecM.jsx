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
import { SiPandora } from 'react-icons/si';
 
export default function JMPrestecM() {
  const navigate=useNavigate();
  const [media, setMedia] = useState({grup1: {fotos: []}});
  const [index, setIndex] = useState(0);
  const [siretorn, setSiretorn] = useState('R');
 
  const [urlw, setUrlw] = useState('');
  const [tipus1, setTipus1] = useState(localStorage.getItem('M_ident'));
  const [tipus2, setTipus2] = useState(localStorage.getItem('M_ident2')); 
  const [passNom,   setPassNom]  = useState(localStorage.getItem('PassNom'));
  const [password,   setPassword]  = useState(localStorage.getItem('PassWord'));
  const [passMail,  setPassMail] = useState(localStorage.getItem('PassMail'));
  const [misaE, setMisaE] = useState(false);
  const [c00, setC00]     = useState(localStorage.getItem('P000'));
  const [cB0, setCB0]     = useState(localStorage.getItem('P0B0'));
  const [c01, setC01]     = useState(localStorage.getItem('P001'));
  const [c02, setC02]     = useState(localStorage.getItem('P002'));
  const [c03, setC03]     = useState(localStorage.getItem('P003'));
  const [c04, setC04]     = useState(localStorage.getItem('P004'));
  const [c05, setC05]     = useState(localStorage.getItem('P005'));
  const [c06, setC06]     = useState(localStorage.getItem('P006'));
  const [c07, setC07]     = useState(localStorage.getItem('P007'));
  const [cB7, setCB7]     = useState(localStorage.getItem('P0B7'));
  const [c08, setC08]     = useState(localStorage.getItem('P008'));
  const [c09, setC09]     = useState(localStorage.getItem('P009'));
  const [c10, setC10]     = useState(localStorage.getItem('P010'));
  const [c11, setC11]     = useState(localStorage.getItem('P011'));
  const [c12, setC12]     = useState(localStorage.getItem('P012'));  
  const [c13, setC13]     = useState(localStorage.getItem('P013'));  
  const [c14, setC14]     = useState(localStorage.getItem('P014'));  
  const [c15, setC15]     = useState(localStorage.getItem('P015'));
  const [c20, setC20]     = useState(localStorage.getItem('P020'));
  const [c25, setC25]     = useState(localStorage.getItem('P025'));
  const [c26, setC26]     = useState(localStorage.getItem('P026'));
  const [c27, setC27]     = useState(localStorage.getItem('P027'));
  const [c16, setC16]     = useState({grup1: {fotos: []}});  
  const [DiferD, setDiferD] =  useState(0);
  const [DiferD2, setDiferD2] =  useState(0);
  const [elements, setElements] = useState([]); 
  const [prestec, setPrestec] = useState(localStorage.getItem('Prestec') || '');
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
    const fetchAllMedia = async () => {
      let Xtip = '';
      if (cB0 === 'M'){Xtip = 'Mobiliari'};
      if (cB0 === 'R'){Xtip = 'Vestuari'};
      if (cB0 === 'T'){Xtip = 'Taller teatre'};
      if (cB0 === 'U'){Xtip = 'Utillatge'};
      if (cB0 === 'Z'){Xtip = 'Tecnic'};

      const grup1Path = `santviStore/${Xtip}/${c15}-${c14}`;
      //console.log('Imatge = ' + grup1Path);
      const grup1 = await fetchMedia(grup1Path);
      setC16({ grup1});     
    };
    fetchAllMedia(); 
  }, [cB0,c13,c14,c15]); 
  
   useEffect(() => {
    const parseDate = (str) => {
      try {
        const [day, month, year] = str.split("/");
        if (!day || !month || !year) return null;
        return new Date(`${year}-${month}-${day}`);
      } catch {
        return null;
      }
    };

    const d1 = parseDate(c02);
    const d2 = parseDate(c03);

    if (d1 && d2 && !isNaN(d1) && !isNaN(d2)) {
      const difference = Math.abs(
        Math.round((d2 - d1) / (1000 * 60 * 60 * 24))
      );
      setDiferD(difference);
    } else {
      setDiferD(0);
    }
    const parseDate2 = (str) => {
      try {
        const [day2, month2, year2] = str.split("/");
        if (!day2 || !month2 || !year2) return null;
        return new Date(`${year2}-${month2}-${day2}`);
      } catch {
        return null;
      }
    };

    const d12 = parseDate2(c02);
    const d22 = parseDate2(c04);

    if (d12 && d22 && !isNaN(d12) && !isNaN(d22)) {
      const difference2 = Math.abs(
        Math.round((d22 - d12) / (1000 * 60 * 60 * 24))
      );
      setDiferD2(difference2);
    } else {
      setDiferD2(0);
    }
  }, [c02, c03, c04]);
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
const grups = [media.grup1];
const canviC02 = (event) => {
  setC02(event.target.value); 
}; 
const canviC03 = (e) => {
  setMisaE(false);
  const valor = e.target.value;
  setC03(valor);
  if (valor.length === 10) {
    const regex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    if (!regex.test(valor)) {
      alert('Format de data incorrecte. Usa dd/mm/yyyy');
    }
  }
};
const canviC04 = (event) => {
  setC04(event.target.value); 
}; 
const canviC05 = (event) => {
  setC05(event.target.value); 
}; 
const canviC06 = (event) => {
  setC06(event.target.value); 
}; 
const canviC07 = (event) => {
  setC07(event.target.value); 
}; 
const canviCB7 = (event) => {
  setCB7(event.target.value); 
}; 
const canviC08 = (event) => {
  setC08(event.target.value); 
}; 
const canviC09 = (event) => {
  setC09(event.target.value); 
}; 
const canviC11 = (event) => {
  setC11(event.target.value); 
}; 
const canviC20 = (event) => {
  const inputValue = event.target.value;
  const inputNumber = Number(inputValue);
//  const c06Number = Number(c06)
//  if (!isNaN(inputNumber) && inputNumber <= c06Number) {
  if (!isNaN(inputNumber) ) {
    setC20(inputValue); 
  } else {
    setC20('1');
    //console.warn("El valor ha de ser numeric");
  }
};
//const canviC20 = (event) => {
//  setC20(event.target.value); 
//}; 
const canviC25 = (event) => {
  setC25(event.target.value); 
}; 
const canviC26 = (event) => {
  setC26(event.target.value); 
}; 
const canviC27 = (event) => {
  setC27(event.target.value); 
}; 
const retornPrestec1 = () => {
  const data = new Date();
    const any = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0'); 
    const dia = String(data.getDate()).padStart(2, '0');
    const hora = String(data.getHours()).padStart(2, '0');
    const minuts = String(data.getMinutes()).padStart(2, '0'); 
    const dataFormatejada = `${dia}/${mes}/${any} a les ${hora}:${minuts} `;
    const dataFormatejada2 = `${dia}/${mes}/${any}`;
    setC27('Retornat a : '+ passNom + ' el '+ dataFormatejada);
    setC04(dataFormatejada2);
    setC10('H');
    setSiretorn('V');
    
};
const retornPrestec2 = () => {  
     gravCanvis({
      c26p: c26,
      c04p: c04,
      c10p: c10
    });
   
  navigate('/Generic04');
};
function MissatgeAvis() {
  return (
    <div style={{ backgroundColor: '#ffeeba', padding: '15px', border: '1px solid #f0ad4e', borderRadius: '5px' }}>
      La data final del préstec no està informada.
    </div>
  );
}

const Oksolicitut1 = () => {
   
    if (c03 === '' || c03 === null || c03.length < 10 ) {
       setMisaE(true);
      return;
    }
    const data = new Date();
    const any = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0'); 
    const dia = String(data.getDate()).padStart(2, '0');
    const hora = String(data.getHours()).padStart(2, '0');
    const minuts = String(data.getMinutes()).padStart(2, '0'); 

    const dataFormatejada = `${dia}/${mes}/${any} a les ${hora}:${minuts}`;
    const dataFormatejada2 = `${dia}/${mes}/${any}`;

    setC26('Acceptat per : ' + passNom + ' el ' + dataFormatejada);
    //setC04(dataFormatejada2);
    setC10('A');
    const resposta = window.confirm("Acceptar sol.licitud?");
   if (resposta) {   
    gravCanvis({
      c26p: ('Acceptat per : ' + passNom + ' el ' + dataFormatejada),
      //c04p: dataFormatejada2,
      c10p: 'A'
    });
    navigate('/Generic04');      
    } else {   
      setC10('S');  
      console.log("Acció cancel·lada per l'usuari.");
    }
  };
  const Nosolicitut1 = () => {
    
    const data = new Date();
    const any = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0'); 
    const dia = String(data.getDate()).padStart(2, '0');
    const hora = String(data.getHours()).padStart(2, '0');
    const minuts = String(data.getMinutes()).padStart(2, '0'); 

    const dataFormatejada = `${dia}/${mes}/${any} a les ${hora}:${minuts}`;
    const dataFormatejada2 = `${dia}/${mes}/${any}`;

    setC26('DENEGADA per : ' + passNom + ' el ' + dataFormatejada);
    setC04(dataFormatejada2);
    setC10('H');
    setC04('');
    const resposta = window.confirm("Denegar sol.licitud?");
   if (resposta) {   
    gravCanvis({
      c26p: ('DENEGADA per : ' + passNom + ' el ' + dataFormatejada),
      c04p: dataFormatejada2,
      c10p: 'H'
    });
    navigate('/Generic04');      
    } else {   
      setC10('S');  
      console.log("Acció cancel·lada per l'usuari.");
    }
  };
const GravCanvisP = () => {
  console.log('***************** ' + c26 + ' --- ' + c04 + ' ..... '+ c10)
   
  gravCanvis({
      c26p: c26,
      c04p: c04,
      c10p: c10
    });
  navigate('/Generic04');
}

const gravCanvis = async ({ c26p, c04p, c10p }) => {
    const docRef = doc(db, 'SantviPres', 'SantviPres_'+c00);
    const docSnapshot = await getDoc(docRef);
    try {
     await updateDoc(docRef, {        
      p00_codi:    c00  || "",
      pB0_tipus:   cB0  || "",               
      p01_numero:  c01  || "", 
      p02_inici:   c02  || "",
      p03_final:   c03  || "",
      p04_real:    c04p  || "",
      p05_notes:   c05  || "",
      p06_clase:   c06  || "",
      p07_DNI:     c07  || "",
      pB7_soci:    cB7  || "",
      p08_nom:     c08  || "",
      p09_observ:  c09  || "",
      p10_situacio: c10p || "",
      p11_diposit: c11  || "",
      p12_reclam:  c12  || "", 
      p20_unitats:  c20  || "", 
      p25_solic:   c25 || "",
      p26_prestec: c26p  || "",
      p27_historic:  c27  || ""     
    });
  
  } catch (error) {
    console.error('Error al modificar el document santviPres:', error);
  }
  const docRefS = doc(db, 'SantviStore', 'santviStore_'+c01);
    try {
      await updateDoc(docRefS, {        
      c18_l4:  c10p  || ""     
    });
     //console.log('gravat a prestec22 ******' + c10)
    
  } catch (error) {
    console.error('Error al modificar el document santvistore:', error);
  }
};

const imatge = { src: c16, alt: 'Una imatge' };
const Sacabat = () => {
  if(prestec === 'S') {
    navigate('/JMPrestecC');
  } else {  
    navigate('/Generic04');
  }
}


return (
    <>
    <JMHeader/>
    <div>
      <span  className="brand-title204R0" 
               style={{ backgroundColor: '#f0f0f0' }}>
              Gestió de Préstecs
      </span>
      <div className="P04R0">
        <span className="brand-title204R0">                                   
             {  cB0 === 'R' ? 'Inventari: Vestuari' 
              : cB0 === 'M' ? 'Inventari: Maquillatge' 
              : cB0 === 'U' ? 'Inventari: Utillatge'
              : cB0 === 'T' ? 'Inventari: Taller teatre'
              : cB0 === 'Z' ? 'Inventari: Tècnics'
              : cB0}
        </span>
      </div>
   
        <Container className="mt-1">
          <Row className="justify-content-center">
           <Col md={6}>
            <Card>
              <Card.Body>
              <div className='P03-cap2'>
                 <div className='P03-lin1'>
                  {c10 ===  'A' &&  (
                   <div className="brand-title204R0" >Préstec Actiu</div>
                  )}
                  {c10 ===  'S' &&  (
                   <div className="brand-title204R0" >Solicitud Préstec</div>
                  )}
                  {c10 ===  'H' &&  (
                   <div className="brand-title204R0" >Històric </div>
                  )}
                  {c10 ===  'D' &&  (
                   <div className="brand-title204R0" >Préstec Actiu DEMORAT</div>
                  )} 
                   Codi Préstec :&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{c00}</strong> <br/>
                   <br></br>
                     Peça en préstec:&nbsp; <strong>{c01} - {c13}</strong>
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
                    {c10 ===  'H' && (
                     <>
                     Data Retornat :&nbsp; <strong>{c04}</strong> <br/>
                     </>
                    )}
                    {c10 !=  'S' && (
                      <>
                    Reclamat :&nbsp; <strong>{c12}</strong>  <br/> 
                      </>
                    )}
                 </div>                  
               </div>     
              <div className='P03-cap2P'>
                <div className='P03-lin1'> 
                   
                    <div className="contenidor-flexAR">
                      <label className="nom-textAR" >Nom</label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={c08}
                            onChange={canviC08}
                            rows="1"
                        />
                  </div>
                   <div className="contenidor-flexAR">
                      <label className="nom-textAR" >Telèfon</label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={c07}
                            onChange={canviC07}
                            rows="1"
                        />
                  </div>
                      <div className="contenidor-flexAR">
                      <label className="nom-textAR" >E-Mail</label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={c06}
                            onChange={canviC06}
                            rows="1"
                        />
                  </div>
                  </div>
                  <div className="contenidor-flexAR">
                      <label className="nom-textAR">Num.Soci</label>
                      <textarea                       
                          className="Icustom-textareaAR"
                            value={cB7}
                            onChange={canviCB7}
                            rows="1"
                        />
                  </div>
                    <div className="contenidor-flexAR">
                      <label className="nom-textAR" >Inici</label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={c02}
                            onChange={canviC02}
                            rows="1"
                        />
                    </div>
                    <div className="contenidor-flexAR">
                      <label className="nom-textAR" >Final</label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={c03}
                            onChange={canviC03}
                            placeholder="dd/mm/yyyy"
                            rows="1"
                        />
                         <div className="Icustom-textareaAR">({DiferD} díes)</div>
                    </div>
                   {(misaE === true) && (
              <div style={{ backgroundColor: '#ffeeba', padding: '15px', border: '1px solid #f0ad4e', borderRadius: '5px' }}>
               La data final del préstec no està informada.
              </div> 
              )}
               {(c04 != '') && (  
                    <div className="contenidor-flexAR">
                      <label className="nom-textAR">Real</label>
                      <textarea                       
                          className="Icustom-textareaAR"
                            value={c04}
                            onChange={canviC04}
                            rows="1"
                        />
                   
                    <div className="Icustom-textareaAR">({DiferD2} díes)</div>
                </div>
               )}


                    <div className="contenidor-flexAR">
                      <label className="nom-textAR">Unitats</label>
                      <textarea                       
                          className="Icustom-textareaAR"
                            value={c20}
                            onChange={canviC20}
                            rows="1"
                        />
                 </div>
                 <div   className="contenidor-flexAR">                
                   
                      <label className="nom-textAR" >Observ. </label>
                      <textarea                         
                          className="Icustom-textareaAR"
                            value={c09}
                            onChange={canviC09}
                            rows="1"
                        />
                  </div>
                  <div className="contenidor-flexAR">
                      <label className="nom-textAR">Dipòsit</label>
                      <textarea                       
                          className="Icustom-textareaAR"
                            value={c11}
                            onChange={canviC11}
                            rows="1"
                        />
                  </div>
                  <div className="contenidor-flexAR">
                      <label className="nom-textAR"></label>
                      <textarea                       
                          className="Icustom-textareaAR"
                            value={c25}
                            onChange={canviC25}
                            rows="1"
                        />
                  </div>
                 {(c26 != '') && (   
                  <div className="contenidor-flexAR">
                      <label className="nom-textAR"></label>
                      <textarea                       
                          className="Icustom-textareaAR"
                            value={c26}
                            onChange={canviC26}
                            rows="1"
                        />
                  </div>
                 )}
                  {(c27 != '') && (
                   <div className="contenidor-flexAR">
                      <label className="nom-textAR"></label>
                      <textarea                       
                          className="Icustom-textareaAR"
                            value={c27}
                            onChange={canviC27}
                            rows="1"
                        />
                  </div>           
                  )}            
                </div> 
              
              
              <div> </div>
              <div className="d-flex gap-3">            
               <Button className="mb-2" 
                           variant="warning"
                           size='sm'
                           type='submit'
                          onClick={Sacabat}>
                     Enrere
               </Button> 
              {(password.charAt(12) ===  'X')  &&
               (c10 === 'A')                    && (               
               <Button className="mb-2" 
                       variant='primary'
                       size='sm'                          
                       type='submit'                       
                       onClick={GravCanvisP}>
                        Guardar Canvis
               </Button>
               )};  
              {(password.charAt(12) ===  'X')  &&
               (siretorn === 'R') &&
               (c10 === 'A')                   && (          
               <Button className="mb-2"
                       variant='primary' 
                       size='sm'                          
                        type='submit'
                          onClick={retornPrestec1}>              
                         Retorn Préstec
                </Button> 
              )}           
               {(password.charAt(12) ===  'X')  &&
               (siretorn === 'V')   && (            
               <Button className="mb-2"  
                       variant='primary'
                       size='sm'                         
                           type='submit'
                          onClick={retornPrestec2}>              
                          Validar retorn Préstec
                </Button> 
              )} 
               {(password.charAt(12) ===  'X')  &&            
               (c10 === 'S')                   && (          
               <>
               <Button className="mb-2" 
                       variant='primary'
                       size='sm'                          
                           type='submit'
                          onClick={Oksolicitut1}>              
                          Acceptar Sol.licitud
                </Button> 
                 <Button className="mb-2"
                        variant ='primary'
                        size='sm'                           
                        type='submit'
                       onClick={Nosolicitut1}>              
                          Denegar  Sol.licitud
                </Button>
                </> 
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
}
