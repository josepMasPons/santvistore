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
import { doc, updateDoc, 
          getDoc, setDoc,
          getDocs, collection, 
          query, orderBy, 
          limit  } from 'firebase/firestore'; 
import { deleteObject } from 'firebase/storage'; 
import { useNavigate } from 'react-router-dom';

export default function Pantalla05A() {
  const navigate=useNavigate();
  const [file, setFile] = useState(null);
  const [media, setMedia] = useState({grup1: {fotos: []}});
  const [urlw, setUrlw] = useState('');  
  const [passNom,   setPassNom]  = useState(localStorage.getItem('PassNom'));
  const [tipus1, setTipus1] = useState(localStorage.getItem('M_ident'));
  const [tipus2, setTipus2] = useState(localStorage.getItem('M_ident2'));  
  const [c00, setC00] = useState(9000);
  const [c01, setC01] = useState(9000);
  const [c02, setC02] = useState('X');  
  let c03 = '';
  let c04 = '';
  let c05 = '';
  let c06 = '';
  let c07 = '';
  let c08 = '';
  let c09 = '';
  let c10 = '';
  let c11 = '';
  let c12 = '';
  let c13 = '';
  let c14 = '';
  let c15 = '';
  let c16 = '';
  let c17 = '';
  let c18 = '';
  let c19 = '';  
 
  /*   IDENTIFICADOR =
  ' c00',   = codi      
  ' c01',   = nom 
  ' c02',   = RMV 
  ' c03',   = grup  
  ` c04     = subgrup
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
  const [elements, setElements] = useState([]);
  
  const [ngrup, setNgrup]       = useState(c03); 
  const [nsubgrup, setNsubgrup] = useState(c04);
  const [nnom, setNnom]         = useState(c05);
  const [nquant, setNquant]     = useState(c06);
  const [nmides, setNmides]     = useState(c07);
  const [nhdn, setNhdn]         = useState(c08);
  const [ncolor, setNcolor]     = useState(c09);
  const [nubic, setNubic]       = useState(c10);
  const [nobres, setNobres]     = useState(c11);
  const [nnotes, setNnotes]     = useState(c12);
  const [salta, setSalta] = useState (0);  
  const [pujari, setPujari] = useState (0);  
  
  const fetchAllMedia = async () => {
    const grup1Path = `santviStore/${localStorage.getItem('M_ident')}/${c02}-${c01}`;
    const grup1 = await fetchMedia(grup1Path);
    setMedia({ grup1 });
  };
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
      const fetchAllMediaI = async () => {
        try {
          const colRef = collection(db, 'SantviStore');
          const q = query(colRef, orderBy("c00_codi", "desc"), limit(1));
          const querySnapshot = await getDocs(q);
    
          let lastC00 = 0;

          querySnapshot.forEach((doc) => {
            lastC00 = doc.data().c00_codi;
          });
          lastC00 = parseInt(lastC00, 10); 
          if (!isNaN(lastC00)) {
              setC00(lastC00 + 1); 
              setC01(lastC00 + 1);  
          } else {
               console.log("El valor de lastC00 no és numèric.");
          }
          setC02(localStorage.getItem('M_ident2'));
    
        } catch (error) {
          console.error('Error en obtenir l\'últim c00:', error);
        }
      };    
      fetchAllMediaI(); 

      //************************************** 
    const anularReturn = (event) => {
      event.preventDefault();

       // 1.- evita que el butó enrera et tregui de l'aplicació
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
  const handleSelect = (selectedIndex) => { 
    setUrlw(elements[selectedIndex].url);    
    const selectedType = elements[selectedIndex].type;
   };
const canviGrup = (event) => {
  setNgrup(event.target.value); 
}; 
const canviSubgrup = (event) => {
  setNsubgrup(event.target.value); 
}; 
const canviQuant = (event) => {
  setNquant(event.target.value); 

};const altaDoc = async () => {
  const docRef = doc(db, 'SantviStore', 'santviStore_' + c00);
  try {
    // Verificar si el document ja existeix
    const docSnapshot = await getDoc(docRef);
    const data = new Date();
    const any = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0'); // Els mesos comencen per 0, per això afegim 1
    const dia = String(data.getDate()).padStart(2, '0');
    const hora = String(data.getHours()).padStart(2, '0');
    const minuts = String(data.getMinutes()).padStart(2, '0');
    const dataFormatejada = `${hora}:${minuts} ${dia}/${mes}/${any} `;

    if (docSnapshot.exists()) {
      console.error('El document ja existeix.');
      return;
    }
    let c00_codi2 = c00.toString();
    let c01_nom2 = c01.toString();
    // Si el document no existeix, crear-lo
    await setDoc(docRef, {
      c00_codi: c00_codi2,
      c01_nom: c01_nom2,  
      c02_RMV: localStorage.getItem('M_ident2'),               
      c03_grup: ngrup || "", 
      c04_subg: nsubgrup || "",
      c05_descrip: nnom || "",
      c06_quant: nquant || "",
      c07_Mides: nmides || "",
      c08_HDN: nhdn || 'U', // Aquest manté 'U' si no està informat
      c09_color: ncolor || "",
      c10_ubic: nubic || "",
      c11_obra: nobres || "",
      c12_notes: nnotes || "",
      c13_data: dataFormatejada,
      c14_usu: passNom || "",
      c15_l1: "",
      c16_l2: "",
      c17_l3: "",
      c18_l4: "",
      c19_final: '*****'
    });
    setSalta(1);
    localStorage.setItem('M001', c01_nom2);
    localStorage.setItem('M002', localStorage.getItem('M_ident2'));
    localStorage.setItem('M003', ngrup);
    localStorage.setItem('M004', nsubgrup);
    localStorage.setItem('M005', nnom);
    localStorage.setItem('M006', nquant);  
    localStorage.setItem('M007', nmides);
    localStorage.setItem('M008', nhdn); 
    localStorage.setItem('M009', ncolor); 
    localStorage.setItem('M010', nubic); 
    localStorage.setItem('M011', nobres); 
    localStorage.setItem('M012', nnotes); 
   
    console.log('Document creat correctament.' + localStorage.getItem('M_ident2'));
  } catch (error) {
    console.error('Error en crear el document:', error);
  }
};

const canviMides = (event) => {
  setNmides(event.target.value); 
}; 
const canviColor = (event) => {
  setNcolor(event.target.value); 
}; 
const canvihdn = (event) => {
  setNhdn(event.target.value); 
}; 
const canviNotes = (event) => {
  setNnotes(event.target.value); 
}; 
const canviObres = (event) => {
  setNobres(event.target.value); 
}; 
const canviUbic = (event) => {
  setNubic(event.target.value); 
}; 
const canviNom = (event) => {
  setNnom(event.target.value); 
}; 

const iniciPujada = () => {
     setPujari(1);
};
const iniciElim = () => {
     setPujari(2);
};
const deleteImage = async (imageName) => {
  try {
    const storageRef = refCar(storageCar, `santviStore/${localStorage.getItem('M_ident')}/${c02}-${c01}/${imageName}`);
    await deleteObject(storageRef);
    console.log('Imatge eliminada correctament');
    // Després d'eliminar, actualitzar la llista d'imatges
    await fetchAllMedia();
  } catch (error) {
    console.error('Error en eliminar la imatge:', error);
  }
};
const handleFileChange = (event) => {
  const selectedFile = event.target.files[0];
  setFile(selectedFile);
  
};
const uploadImage = () => {
  if (!file) {
    console.error('No s\'ha seleccionat cap imatge.');
    return;
  }
  const storageRef = 
      refCar(storageCar,`santviStore/${localStorage.getItem('M_ident')}/${c02}-${c01}/${file.name}`);
  // Pujar la imatge a Firebase Storage amb un resum del progrés
  const uploadTask = uploadBytesResumable(storageRef, file);
  // Gestionar l'estat de la pujada
  uploadTask.on(
    'state_changed',
    (snapshot) => {
      const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
      console.log(`Pujada al ${progress}%`);
    },
    (error) => {
      console.error('Error en pujar la imatge:', error);
    },
  async () => {
  try {
    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
    console.log('Imatge carregada correctament:', downloadURL);
    // Un cop carregada la imatge, torna a carregar la llista de miniatures
    await fetchAllMedia();
  } catch (error) {
    console.error('Error en obtenir el download URL després de pujar la imatge:', error);
  }
}
);
};
return (
  <>
    <JMHeader />    
    <div className="inventari-requadre">
                <span className="brand-title2">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                Inventari: {tipus1}
                </span>
    </div>
    <div>
       <Container className="mt-4">
          <Row className="justify-content-center">
            <Col md={6}>
              <Card>
                <Card.Body>
                  {(salta === 0 || salta === 1) && (
                    <>
                      <div className="mt-2">
                       
                        <textarea
                          className="SVTitulo mt-2 brand-title"
                          
                          value={nnom}
                          onChange={canviNom}
                          placeholder={c05}
                          rows="1"
                        />
                        <br />
                      </div>
                      <div>
                        

                      <div className="P03-cap2 ">
                 <div className="P03-lin1">
                   <div className="contenidor-flex">
                     <div className="nom-text">Grup :</div>                 
                     <textarea
                     className="Icustom-textarea"
                     value={ngrup}
                     onChange={canviGrup}
                     placeholder={c03}
                     rows="1"
                    />
                    <br />
                   </div>
                   <div className="contenidor-flex">
                    <div className="nom-text">Subgrup :</div>                      
                    <textarea
                     className="Icustom-textarea"
                     value={nsubgrup}
                     onChange={canviSubgrup}
                     placeholder={c04}
                     rows="1"
                    />
                    <br />                    
                 </div>
                 </div>
                 </div>
                 <div>
                 </div>
                 <div className="P03-cap2">
                 <div className="P03-lin1">
                 <div className="contenidor-flex">
                   <div className="nom-text">Quant. :</div>                   
                   <textarea
                     className="Icustom-textarea"
                     value={nquant}
                     onChange={canviQuant}
                     placeholder={c06}
                     rows="1"
                   />
                   <br />
                   </div>
                   <div className="contenidor-flex">
                    <div className="nom-text">Mides :</div>     
                     <textarea
                     className="Icustom-textarea"
                     value={nmides}
                     onChange={canviMides}
                     placeholder={c07}
                     rows="1"
                    />
                    <br />
                    </div>
                    <div className="contenidor-flex">
                    <div className="nom-text">Color :</div>     
                     <textarea
                     className="Icustom-textarea"
                     value={ncolor}
                     onChange={canviColor}
                     placeholder={c09}
                     rows="1"
                   />
                   <br />
                   </div>
                    <div className="contenidor-flex">
                    <div className="nom-text">Notes:</div>    
                     <textarea
                     className="Icustom-textarea"
                     value={nnotes}
                     onChange={canviNotes}
                     placeholder={c12}
                     rows="1"
                   />
                 </div>
               </div>
            
               </div>
               <div className="P03-cap2">
                 <div className="P03-lin1">
                 <div className="contenidor-flex">
                  <div className="nom-text">Utilitzat a:</div>    
                   <textarea
                     className="Icustom-textarea"
                     value={nobres}
                     onChange={canviObres}
                     placeholder={c11}
                     rows="1"
                   />
                   <br />
                   </div>
                    <div className="contenidor-flex">
                    <div className="nom-text">Ubicació :</div>    
                
                   <textarea
                     className="Icustom-textarea"
                     value={nubic}
                     onChange={canviUbic}
                     placeholder={c10}
                     rows="1"
                   />
                   <br />
                   </div>
                 </div>
               </div>
               <br></br>
               <div className="d-flex gap-2 menys-espai">
                 <Button className="mb-2" 
                     variant="warning"
                     size='sm'
                     type='button'                                    
                     onClick={()=> navigate('/Generic04')}>
                      Enrere
                 </Button>                         
                 {salta === 0 && (
                    <Button className="mb-2" 
                         variant="primary"
                         size='sm'
                         type='button'                                    
                         onClick={altaDoc}>
                            Confirma Alta
                    </Button>                
                 )}
              </div>
             </div>
                    </>
                  )}
              {salta === 1 && (
                    <div className="IcolorPhoto">
                      {pujari === 0 && (
                        <div className="d-flex gap-2  menys-espai">
                           <Button className="mb-2" 
                                variant="primary"
                                size='sm'
                                type='button'                                    
                                onClick={iniciElim}>
                               Eliminar Imatges
                           </Button>
                           <Button className="mb-2" 
                                variant="primary"
                                size='sm'
                                type='button'                                    
                                onClick={iniciPujada}>
                                 Pujar Imatge
                           </Button>                          
                        </div>
                      )}
                      {pujari === 2 && (
                        <div>
                          {elements.map((element, idx) => (
                            <div key={idx} className="M4thumbnail-wrapper">
                              <LazyLoadImage
                                src={element.url}
                                className="M4thumbnail-image"
                                alt={`Miniatura ${idx}`}
                                effect="blur"
                              />
                              <Button className="mb-2" 
                                variant="primary"
                                size='sm'
                                type='button'                                    
                                onClick={() => deleteImage(element.name)}>
                                 Eliminar Imatge
                           </Button> 
                           </div>
                          ))}
                        </div>
                      )}
                      {pujari === 1 && (
                        <div>
                          <input
                            className="ImP02-buto"
                            type="file"
                            onChange={handleFileChange}
                          />
                          <Button className="mb-2" 
                                variant="primary"
                                size='sm'
                                type='button'                                    
                                onClick={uploadImage}>
                               acceptar pujar foto 
                           </Button> 
                         
                        </div>
                      )}
                      {(pujari === 0 || pujari === 1) && (
                        <div className="M4thumbnail-container">
                          {elements.map((element, idx) => (
                            <LazyLoadImage
                              key={idx}
                              src={element.url}
                              className="M4thumbnail-image"
                              alt={`Miniatura ${idx}`}
                              effect="blur"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
  );
  </div>
  </>  
);
};