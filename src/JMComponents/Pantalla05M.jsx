
// --- REVISAT VERSIO 6   10/03/2025  ---------------
import React, { useEffect, useState } from 'react';
import { Modal, Form, Button, Container, Row, Col, Card} from "react-bootstrap";
import "./Pantalla05.css";
import { ref as refCar, listAll, getDownloadURL, uploadBytesResumable } from 'firebase/storage'; 
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {storageCar, db } from '../firebaseLoc'; 
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { doc, updateDoc,deleteDoc, } from 'firebase/firestore'; 
import { deleteObject } from 'firebase/storage'; 
import JMHeader from "./JMHeader";
import { useBootstrapMinBreakpoint } from 'react-bootstrap/esm/ThemeProvider';
import { useNavigate } from 'react-router-dom';
export default function Pantalla05() {  
  const navigate=useNavigate();
  const [qfotos, setQfotos] = useState(0);
  const [file, setFile] = useState(null);
  const [media, setMedia] = useState({grup1: {fotos: []}});
  const [urlw, setUrlw] = useState('');  
  const [passNom,   setPassNom]  = useState(localStorage.getItem('PassNom'));
  const [password,  setPassword]  = useState(localStorage.getItem('PassWord'));
  const [tipus1, setTipus1] = useState(localStorage.getItem('M_ident'));
   const [tipus2, setTipus2] = useState(localStorage.getItem('M_ident2'));  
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
  const [modificacions, setModificacions] = useState(false);

  const siCanvis = () => {
    const siModificat =
      c03 !== ngrup ||
      c04 !== nsubgrup ||
      c05 !== nnom ||
      c06 !== nquant ||
      c07 !== nmides ||
      c09 !== ncolor ||
      c10 !== nubic ||
      c11 !== nobres ||
      c12 !== nnotes;
  
    setModificacions(siModificat);
  };
  const [entrarModal, setEntrarModal] = useState(false); 
  const [suprimModal, setSuprimModal] = useState(false); 
  const [suprimir, setSuprimir] = useState(false);   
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
      setQfotos(fotos.length);
      return { fotos};
    } catch (error) {
      console.error("Error en obtenir l'URL de descàrrega:", error);
      return { fotos: []};
    }     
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
  useEffect(() => {
    if (suprimir)  {
     baixatotal();
     navigate('/Pantalla04');
    }
  }, [suprimir]);


  const baixatotal = async () => {    
    try {
       const docRef = doc(db, 'SantviStore', 'santviStore_'+c00);     
       await deleteDoc(docRef);
       console.log("Document eliminat correctament");
    } catch (error) {
       console.error("Error eliminant el document: ", error);
     }

     setSuprimModal(false);
     setSuprimir(false);
   }
  const grups = [media.grup1];
  const handleSelect = (selectedIndex) => { 
    setUrlw(elements[selectedIndex].url);    
    const selectedType = elements[selectedIndex].type;
   };
  const enrere = async () => {
    if(modificacions) { 
      setEntrarModal(true);
    } else {
    setEntrarModal(false); 
    navigate('/Pantalla05');
  }};
  const tancar = () => {
    setModificacions(false);
    setEntrarModal(false);
    navigate('/Pantalla05');
  }
    const sacabat = () => {
      console.log('butó clicat ......')
    navigate('/Pantalla05');
  }
  const actualitzar2 = async () => {
    actualitzar();
    navigate('/Pantalla05');
  }
  const actualitzar = async () => {
    
    if (!c00) {
      console.error('No s\'ha trobat l\'ID del document.');
      return;
    }   
    const docRef = doc(db, 'SantviStore', 'santviStore_'+c00);  
    try {
      await updateDoc(docRef, {
        c03_grup : ngrup,
        c04_subg: nsubgrup,
        c05_descrip: nnom,
        c06_quant: nquant,
        c07_Mides: nmides,
        c09_color: ncolor,
        c10_ubic: nubic,
        c11_obra: nobres,
        c12_notes: nnotes  
      });  
    localStorage.setItem('M003', ngrup);
    localStorage.setItem('M004', nsubgrup);
    localStorage.setItem('M005', nnom);
    localStorage.setItem('M006', nquant);  
    localStorage.setItem('M007', nmides);
     
    localStorage.setItem('M009', ncolor); 
    localStorage.setItem('M010', nubic); 
    localStorage.setItem('M011', nobres); 
    localStorage.setItem('M012', nnotes); 
   
      console.log('Camp notes actualitzat correctament.');
      setModificacions(false);
      setEntrarModal(false);
    } catch (error) {
      console.error('Error en actualitzar :' + c00 + error);
    }
    
  };

  const eliminar2 = () => {
    setSuprimir(true);
    setSuprimModal(false);
  } 
  const noEliminar = () => {
    setSuprimModal(false);
  }
  const eliminar = async (idDocument) => {
   setSuprimModal(true);
   setSuprimir(false);


};
const canviGrup = (event) => {
  setNgrup(event.target.value);
  siCanvis(); 
}; 
const canviSubgrup = (event) => {
  setNsubgrup(event.target.value);
  siCanvis();  
}; 
const canviQuant = (event) => {
  setNquant(event.target.value); 
  siCanvis(); 
}; 
const canviMides = (event) => {
  setNmides(event.target.value);
  siCanvis();  
}; 
const canviColor = (event) => {
  setNcolor(event.target.value);
  siCanvis();  
}; 
const canvihdn = (event) => {
  setNhdn(event.target.value);
  siCanvis();  
}; 
const canviNotes = (event) => {
  setNnotes(event.target.value);
  siCanvis();  
}; 
const canviObres = (event) => {
  setNobres(event.target.value);
  siCanvis();  
}; 
const canviUbic = (event) => {
  setNubic(event.target.value);
  siCanvis();  
}; 
const canviNom = (event) => {
  setNnom(event.target.value);
  siCanvis();  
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
  <JMHeader/>
  <div>
    <div className="inventari-requadre">
                <span className="brand-title2">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                Inventari: {tipus1}
                </span>
    </div>
    <Container className="mt-5">
      <Row className="justify-content-center menys-espai">
        <Col md={4}>
          <Card  className="p-2 small-card"> 
            <div className="mt-2 mb-1">
              <textarea
                      className="SVTitulo brand-title small-textarea"
                      value={nnom}
                      onChange={canviNom}
                      placeholder={c05}
                      rows="1"
              />
            </div>
            <Card.Body className='p-1 menys-espai'>
             
              <div className="P03-cap2 menys-espai">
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
               <div className="P03-cap2 P03-lin1">                 
                 <div className="contenidor-flex">
                  <div className="nom-text">Utilitzat a:</div>    
                   <textarea
                     className="Icustom-textarea"
                     value={nobres}
                     onChange={canviObres}
                     placeholder={c11}
                     rows="1"
                   />                  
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
                 </div>                  
               </div> 
               </Card.Body> 
               <br></br>     
               <div className="d-flex gap-2 menys-espai">
               <Button className="mb-2" 
                     variant="warning"
                     size='sm'
                     type='button'
                     onClick={sacabat}>
                        Enrere
                 </Button>
                {modificacions && (
                  <Button className="mb-2" 
                     variant="primary"
                     size='sm'
                     type='button'
                     onClick={actualitzar}>                      
                        Actualitzar registre
                 </Button>
                )}
                 {qfotos === 0 && (
                  <Button className="mb-2" 
                  variant="primary"
                  size='sm'
                  type='button'
                  onClick={eliminar2}>                
                     Eliminar registre
              </Button>
                    
                 )}
               </div>       
               <div className="d-flex gap-2  menys-espai">
                 {pujari === 0 && (
                   <div className='d-flex gap-2 mt-3'>
                       {qfotos > 0 && (
                        <Button className="mb-2" 
                        variant="primary"
                        size='sm'
                        type='button'
                        onClick={iniciElim}>                   
                           Eliminar Imatges
                    </Button>                         
                       )}
                    <Button className="mb-2" 
                       variant="primary"
                       size='sm'
                       type='button'
                       onClick={iniciPujada}>                  
                        Pujar Imatge
                    </Button>                     
                   </div>
                 )}
                 </div>       
                 <div className="IcolorPhoto">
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
                             Acceptar foto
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
             </Card>
           </Col>
         </Row>
       </Container>
     </div>
     <div>
     <Modal show={entrarModal} 
            onHide={tancar} 
            size="sm" 
            dialogClassName="modal-sm">     
        <Modal.Header closeButton>
          <Modal.Title>Pendent canvi</Modal.Title>
        </Modal.Header>
        { /*<Modal.Body> </Modal.Body>*/}        
        <Modal.Footer>
          <Button variant='secondary' onClick={tancar}>
            Anular canvis 
          </Button>
          <Button variant='primary' onClick={actualitzar2}>
            gravar 
          </Button>
        </Modal.Footer>
      </Modal> 
    </div>      
    <div>
    <Modal show={suprimModal} 
            onHide={noEliminar} 
            size="sm" 
            dialogClassName="modal-sm">
     
        <Modal.Header closeButton>
          <Modal.Title>Confirmar</Modal.Title>
        </Modal.Header>
        { /*<Modal.Body> </Modal.Body>*/}
        <Modal.Footer>
          <Button variant='secondary' onClick={noEliminar}>
            Mantenir
          </Button>
          <Button variant='primary' onClick={eliminar2}>
            Eliminar 
          </Button>
        </Modal.Footer>
      </Modal> 
    </div>      
  </>       
  );
}
