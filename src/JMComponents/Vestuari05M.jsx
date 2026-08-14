// --- REVISAT VERSIO 6   10/03/2025  ---------------
//  *************** ESPECIFIC PER ROBA  **************
import React, { useEffect, useState } from 'react';
import {Button, Container, Modal, Row, Col, Card} from "react-bootstrap";
import "./Pantalla05.css";
import { ref as refCar, listAll, getDownloadURL, uploadBytesResumable } from 'firebase/storage'; 
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {storageCar, db } from '../firebaseLoc'; 
import { LazyLoadImage } from 'react-lazy-load-image-component';
import Farmilla    from "../imatges/Farmilla.jpg";
import Fpantalons  from "../imatges/Fpantalons.jpg";
import FCamisa     from "../imatges/Fcamisa.jpg";
import FpantalonsC from "../imatges/FpantalonsCurts.jpg";
import Fbrusa      from "../imatges/Fbruses.jpg";
import Famericana  from "../imatges/Famericana.jpg";
import Fjaque      from "../imatges/Fjaqué.jpg";
import Fcosset     from "../imatges/Fcosset.jpg";
import FfaldillaL  from "../imatges/Ffaldilla llarga.jpg";
import FMiniF      from "../imatges/Fminifaldilla.jpg";
import Ffaldilles from "../imatges/Ffaldilles.jpg";
import Ftop       from "../imatges/Ftop.jpg"; 
import Fvestit     from "../imatges/Fvestit.jpg";
import Fjaqueta     from "../imatges/Fjaqueta.png";
import Fcasaca     from "../imatges/Fcasaca.jpg";
import Fvaris     from "../imatges/Fvaris.jpg";
import Fcinturo     from "../imatges/Fcinturo.jpg";
import Fbarret     from "../imatges/Fbarret.jpg";
import Fpamela     from "../imatges/Fpamela.jpg";
import Fboina     from "../imatges/Fboina.jpg";
import Fcapa     from "../imatges/Fcapa.jpg";
import Ftunica     from "../imatges/Ftunica.jpg";
import Fabric     from "../imatges/Fabric.jpg";
import Fmocador     from "../imatges/Fmocadors.jpg";
import Fxal     from "../imatges/Fxal.jpg";
import Fguants     from "../imatges/Fguants.jpg";
import Fanimals    from "../imatges/Fanimals.jpg";

import Fdimoni     from "../imatges/Fdimoni.jpg";
import Fangel     from "../imatges/Fangel.jpg";
import Fpastor     from "../imatges/Fpastor.jpg";
import Fpersonatge     from "../imatges/Fpersonatge.jpg";
import JMHeader from "./JMHeader";
import { doc, updateDoc, deleteDoc,
          getDoc, setDoc,
          getDocs, collection, 
          query, orderBy, writeBatch,
          limit  } from 'firebase/firestore'; 
import { deleteObject } from 'firebase/storage'; 
import { useNavigate } from 'react-router-dom';
export default function Vestuari05M() {
  const navigate=useNavigate();
  const [primer, setPrimer] = useState('99000');
  const [isOpenG, setIsOpenG] = useState(false);
  const [selectedG, setSelectedG] = useState(localStorage.getItem('M008'));
  const [isOpenC, setIsOpenC] = useState(false);
  const [selectedC, setSelectedC] = useState(localStorage.getItem('M009'));
  const [isOpenD, setIsOpenD] = useState(false);
  const [selectedD, setSelectedD] = useState(localStorage.getItem('M015'));
  const [isOpenT, setIsOpenT] = useState(false);
  const [selectedT, setSelectedT] = useState(localStorage.getItem('M007'));
  const [isOpenE, setIsOpenE] = useState(false);
  const [selectedE, setSelectedE] = useState(localStorage.getItem('M004'));
  const [isOpenA, setIsOpenA] = useState(false);
  const [selectedA, setSelectedA] = useState(localStorage.getItem('M017'));
  const [isOpenU, setIsOpenU] = useState(false);
  const [selectedU, setSelectedU] = useState(localStorage.getItem('M010'));
  const [isOpenZ, setIsOpenZ] = useState(false);
  const [selectedZ, setSelectedZ] = useState(localStorage.getItem('M011'));
  const [isOpenX, setIsOpenX] = useState(false);
  const [selectedX, setSelectedX] = useState('');
  const [memoryL, setMemoryL] = useState(localStorage.getItem('MemVLletra')); 
  const [memoryN, setMemoryN] = useState(localStorage.getItem('MemVNom'));
  const [memoryLOld, setMemoryLOld] = useState(''); 
  const [fileA, setFileA] = useState(null);
  const [media, setMedia] = useState({grup1: {fotos: []}});
  const [urlw, setUrlw] = useState(''); 
  const [passMail, setPassMail] = useState(localStorage.getItem('PassMail')); 
  const [passNom,   setPassNom]  = useState(localStorage.getItem('PassNom'));
  const [tipus1, setTipus1] = useState(localStorage.getItem('M_ident'));
  const [elements, setElements] = useState([]);
  const [c00, setC00] = useState(localStorage.getItem('M000'));
  const [c01, setC01] = useState(localStorage.getItem('M001'));
  const [c02, setC02] = useState(localStorage.getItem('M002'));  
  const [ngrup, setNgrup]       = useState(localStorage.getItem('M003')); 
  const [nsubgrup, setNsubgrup] = useState(localStorage.getItem('M004'));
  const [nnom, setNnom]         = useState(localStorage.getItem('M005'));
  const [nquant, setNquant]     = useState(localStorage.getItem('M006'));
  const [nmides, setNmides]     = useState(localStorage.getItem('M007'));
  const [nhdn, setNhdn]         = useState(localStorage.getItem('M008'));
  const [ncolor, setNcolor]     = useState(localStorage.getItem('M009'));
  const [nubic, setNubic]   = useState(localStorage.getItem('M010'));
  const [nobres, setNobres]   = useState(localStorage.getItem('M011'));
  const [nnotes, setNnotes]     = useState(localStorage.getItem('M012'));
  const [ndibuix, setNdibuix]     = useState(localStorage.getItem('M015'));
  const [nobservacions, setNobservacions]   = useState(localStorage.getItem('M016'));
  const [nobservacionsOld, setNobservacionsOld] = useState (''); 
  const [nambient, setNambient]       = useState(localStorage.getItem('M017'));
  const [salta, setSalta] = useState (30); 
  const [qfotos, setQfotos] = useState(0);
  const [eliminI, setEliminI] = useState(null) ;
  const [showModal, setShowModal] = useState(false);
  const [showModaG, setShowModaG] = useState(false);
  const [showModalRegVV, setShowModalRegVV] = useState(false);
  const [showModalRegA, setShowModalRegA] = useState(false);
  const [sipendent, setSipendent] = useState(false);
    
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [isOpenLocation, setIsOpenLocation] = useState(false);
  const [isOpenCategory, setIsOpenCategory] = useState(false);
  const [isOpenNumber, setIsOpenNumber] = useState(false);
  
  const toggleLocation = () => setIsOpenLocation(!isOpenLocation);
  const toggleCategory = () => setIsOpenCategory(!isOpenCategory);
  const toggleNumber = () => setIsOpenNumber(!isOpenNumber);
  
  const handleLocationSelect = (location) => {
      setSelectedLocation(location);
      setIsOpenLocation(false); // Tancar el menú després de seleccionar
    };
  
  const handleCategorySelect = (category) => {
      setSelectedCategory(category);
      setIsOpenCategory(false); // Tancar el menú després de seleccionar
    };
  
    const handleNumberSelect = (number) => {
      setSelectedNumber(number);
      setIsOpenNumber(false); // Tancar el menú després de seleccionar
    };
    
  useEffect(() => {
      if((selectedLocation === '' || selectedLocation === null) ||
        (selectedCategory === '' || selectedCategory === null) ||
        (selectedNumber   === '' || selectedNumber   === null))
        
      {
        // no actualitza
      } else {
        setSelectedU
          (`${selectedLocation} ${selectedCategory} ${selectedNumber}`);
        setIsOpenU(false);
        setNubic
          (`${selectedLocation} ${selectedCategory} ${selectedNumber}`);
      }
  }, [selectedLocation,selectedCategory,selectedNumber]);
  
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
 
  useEffect (() => {
    const marcaIniciG = () => {
      if (memoryN === 'Elegància')   {setMemoryLOld(nsubgrup)};
      if (memoryN === 'Ambient')     {setMemoryLOld(nambient)}; 
      if (memoryN === 'Gènere')      {setMemoryLOld(nhdn)}; 
      if (memoryN === 'Color')       {setMemoryLOld(ncolor)}; 
      if (memoryN === 'Dibuix')      {setMemoryLOld(ndibuix)}; 
      if (memoryN === 'Talla')       {setMemoryLOld(nmides)}; 
      if (memoryN === 'Ubicació')    {setMemoryLOld(nubic)}; 
      if (memoryN === 'Situació')    {setMemoryLOld(nobres)}; 
    }  
    marcaIniciG();
  }, [memoryN]); 

  useEffect(() => {    
      const obtenirPrimer = async () => {
        try {
          const linksCollection = collection(db, 'SantviLog');
          const primerRegistre = query(linksCollection, limit(1));
          const querySnapshot = await getDocs(primerRegistre);
    
          if (!querySnapshot.empty) {
            // Comprovar si hi ha almenys un document retornat
            const primerDoc = querySnapshot.docs[0];
            const x = parseInt(primerDoc.data().C00_ident);
            const y = x - 1;
            setPrimer(y);
            console.log('num. registre a gravar  -',y)
            const batch = writeBatch(db);   
            const newDocRef = doc(linksCollection, `SantviDoc_${'00001'}`);
              
            batch.set(newDocRef, {            
              C00_ident: y.toString(),          
            });
            
            batch.commit().then(() => {
              console.log('Dades guardades a Firestore registre primer');
            });    
          } else {
            //console.log('Sense registres inicials');
            setPrimer('99000'); // Valor per defecte si no hi ha cap document
          }
        } catch (error) {
          //console.error('Error en obtenir dades de Firestore: ', error);
          setPrimer('99000'); // Valor per defecte en cas d'error
        }
      }; 
      obtenirPrimer();
   
    }, []); 
  useEffect(() => {
    setSipendent(nobservacions.toLowerCase().includes("pendent"));
  }, [nobservacions]);   
  useEffect(() => {
      const fetchAllMedia = async () => {
        const grup1Path = `santviStore/${localStorage.getItem('M_ident')}/${c02}-${c01}`;
        const grup1 = await fetchMedia(grup1Path);
        setMedia({ grup1});
        console.log('grup 1 '+ grup1Path);
      };
      fetchAllMedia(); 
    }, []);   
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
 const canviQuant = (event) => {
   setNquant(event.target.value)   

}; 
const marcarImatgeRegG = () => {
  if (memoryN === 'Elegància')   {setNsubgrup(memoryL)};
  if (memoryN === 'Ambient')     {setNambient(memoryL)}; 
  if (memoryN === 'Gènere')      {setNhdn(memoryL)}; 
  if (memoryN === 'Color')       {setNcolor(memoryL)}; 
  if (memoryN === 'Dibuix')      {setNdibuix(memoryL)}; 
  if (memoryN === 'Talla')       {setNmides(memoryL)}; 
  if (memoryN === 'Ubicació')    {setNubic(memoryL)}; 
  if (memoryN === 'Situació')    {setNobres(memoryL)}; 
  setShowModaG(true);
}
const VerifGlobal = () => {
  setShowModaG(false);
}
const VerifGlobal2 = () => {
  if (memoryN === 'Elegància')   {setNsubgrup(memoryLOld)};
  if (memoryN === 'Ambient')     {setNambient(memoryLOld)}; 
  if (memoryN === 'Gènere')      {setNhdn(memoryLOld)}; 
  if (memoryN === 'Color')       {setNcolor(memoryLOld)}; 
  if (memoryN === 'Dibuix')      {setNdibuix(memoryLOld)}; 
  if (memoryN === 'Talla')       {setNmides(memoryLOld)}; 
  if (memoryN === 'Ubicació')    {setNubic(memoryLOld)}; 
  if (memoryN === 'Situació')    {setNobres(memoryLOld)}; 
  setShowModaG(false);
}
const Global = async () => {
  

  modiDoc();
  setShowModaG(false);
}
const modiDoc = async () => {
    const data = new Date();
    const any = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0'); 
    const dia = String(data.getDate()).padStart(2, '0');
    const hora = String(data.getHours()).padStart(2, '0');
    const minuts = String(data.getMinutes()).padStart(2, '0');    
    const dataFormatejada = `${dia}/${mes}/${any} a les ${hora}:${minuts} `;
    const docRef = doc(db, 'SantviStore', 'santviStore_'+c00);  
    try {
      await updateDoc(docRef, {    
      c00_codi: c00,
      c01_nom: c01,  
      c02_RMV: localStorage.getItem('M_ident2'),               
      c03_grup: ngrup || "", 
      c04_subg: nsubgrup || "",
      c05_descrip: nnom || "",
      c06_quant: nquant || "",
      c07_Mides: nmides || "",
      c08_HDN: nhdn || '',
      c09_color: ncolor || "",
      c10_ubic: nubic || "",
      c11_obra: nobres || "",
      c12_notes: nnotes || "",
      c13_data: dataFormatejada,
      c14_usu: passNom || "",
      c15_l1: ndibuix || "",
      c16_l2: nobservacions || "",
      c17_l3: nambient ||"",
      c18_l4: "",
      c19_final: '*****'
      });
            
      localStorage.setItem('M001', c01);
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
      localStorage.setItem('M015', ndibuix); 
      localStorage.setItem('M016', nobservacions); 
      localStorage.setItem('M017', nambient); 

    const csvCollection = collection(db, 'SantviLog');
    const batch = writeBatch(db);   
    const newDocRef = doc(csvCollection, `SantviDoc_${primer}`);
    
    batch.set(newDocRef, {
      C00_ident: primer,
      C01_mail: passMail,
      C02_usuari: passNom,
      C03_clase: localStorage.getItem('M_ident2'),
      C04_nom: nnom,
      C05_obra: `Mod. Reg : ${c00}`,
      C06_inici: dataFormatejada,
      C07_final: '',
      C08_notes: '',
    });     
    batch.commit().then(() => {      
      console.log('Dades guardades a Firestore' , primer);
     }).catch((error) => {
       console.error('Error al guardar dades a Firestore:', error);
     });

      setSalta(30);
      console.log('actualitzat el registre correctament !!!')
  } catch (error) {
    console.error('Error al modificar el document:', error);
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
const canviObservacions = (event) => {
  setNobservacions(event.target.value); 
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
  setFileA(selectedFile);
  
};
// *******  fer l'imatge mes petita i menys pesant **************
const resizeImage = async (file, maxWidth, maxHeight) => {
  return new Promise((resolve, reject) => {   
    const img = new Image();     
    const reader = new FileReader(); 
    reader.onload = () => {
      img.src = reader.result; // Especifiquem la imatge a carregar
    };
    reader.onerror = (error) => reject('Error en carregar la imatge');
    reader.readAsDataURL(file);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      // Calcular la proporció per mantenir la imatge dins les mides
      const ratio = Math.min(maxWidth / img.width, maxHeight / img.height);
      const width = img.width * ratio;
      const height = img.height * ratio;
      canvas.width = width;
      canvas.height = height;
      // Dibuixar la imatge redimensionada al canvas
      ctx.drawImage(img, 0, 0, width, height);
      // Convertir el canvas a un blob
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob); // Redimensionat correcte
        } else {
          reject('Error en convertir la imatge al blob');
        }
      }, 'image/jpeg'); // Canvia el tipus segons el que necessitis (png, jpeg...)
    };
    img.onerror = () => reject('Error en carregar la imatge');    
  });  
};
const uploadImage = async () => {
  if (!fileA || !(fileA instanceof Blob)) {
    console.error('No s\'ha seleccionat cap imatge o el fitxer no és vàlid.');
    return;
  }
  try {
    // Redimensiona la imatge abans de pujar-la
    const resizedImageBlob = await resizeImage(fileA, 400, 500);
    const resizedImageFile = new File([resizedImageBlob], fileA.name, { type: 'image/jpeg' });
    const storageRef = refCar(
      storageCar,
      `santviStore/${localStorage.getItem('M_ident')}/${c02}-${c01}/${resizedImageFile.name}`
    );
    const uploadTask = uploadBytesResumable(storageRef, resizedImageFile);
    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        console.log(`Pujada al ${progress}%`);
      },
      (error) => {
        console.error('Error en pujar la imatge:', error);
      },
      async () => {  // Després que la càrrega acabi
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          console.log('Imatge carregada correctament:', downloadURL);
          await fetchAllMedia();
        } catch (error) {
          console.error('Error en obtenir el download URL després de pujar la imatge:', error);
      }}
    );
  } catch (error) {
    console.error('Error al redimensionar la imatge:', error);
  }
};

const toggleMenuG = () => {
  setIsOpenG(!isOpenG);
}  
const DmenuG = (optionG) => {
  setSelectedG(optionG);
  setIsOpenG(false);
  setNhdn(optionG)
  console.log('seleccionat GÈNERE- '+ optionG);
}
const toggleMenuC = () => {
  setIsOpenC(!isOpenC);
}  
const DmenuC = (optionC) => {
  setSelectedC(optionC);
  setIsOpenC(false);
  setNcolor(optionC);
  console.log('seleccionat  COLOR- '+ optionC);
}
const toggleMenuD = () => {
  setIsOpenD(!isOpenD);
}  
const DmenuD = (optionD) => {
  setSelectedD(optionD);
  setIsOpenD(false);
  setNdibuix(optionD);
  console.log('seleccionat DIBUIX -'+optionD);
}
const toggleMenuT = () => {
    setIsOpenT(!isOpenT);
}  
const DmenuT = (optionT) => {
  setSelectedT(optionT);
  setIsOpenT(false);
  setNmides(optionT);
  console.log('seleccionat Talla -'+optionT);
}
const toggleMenuU = () => {
    setIsOpenU(!isOpenU);
}  
const DmenuU = (optionU) => {
  setSelectedU(optionU);
  setIsOpenU(false);
  setNubic(optionU);
  console.log('seleccionat UBICACIO -'+optionU);
}
const toggleMenuZ = () => {
    setIsOpenZ(!isOpenZ);
}  
const DmenuZ = (optionZ) => {
  setSelectedZ(optionZ);
  setIsOpenZ(false);
  setNobres(optionZ);
  console.log('seleccionat Situació -'+optionZ);
}
const toggleMenuE = () => {
    setIsOpenE(!isOpenE);
}  
const DmenuE = (optionE) => {
  setSelectedE(optionE);
  setIsOpenE(false);
  setNsubgrup(optionE);
  console.log('seleccionat ELEGÀNCIA -'+optionE);
}
const toggleMenuA = () => {
  setIsOpenA(!isOpenA);
}  
const DmenuA = (optionA) => {
  setSelectedA(optionA);
  setIsOpenA(false);
  setNambient(optionA);
  console.log('seleccionat Ambient -'+optionA);
}
const toggleMenuX = () => {
    setIsOpenX(!isOpenX);
}  
const DmenuX = (optionX) => {
  setSelectedX(optionX);
  setIsOpenX(false);
 
 let lletra = '';
 if(optionX === 'Talla') {lletra= nmides}
 if(optionX === 'Elegància') {lletra= nsubgrup}
 if(optionX === 'Ambient') {lletra= nambient}
 if(optionX === 'Gènere') {lletra= nhdn}
 if(optionX === 'Color') {lletra= ncolor}
 if(optionX === 'Dibuix') {lletra= ndibuix}
 if(optionX === 'Ubicació') {lletra= nubic}
 if(optionX === 'Situació') {lletra= nobres}
 
 localStorage.setItem('MemVLletra', lletra); 
 localStorage.setItem('MemVNom', optionX); 
 //console.log('seleccionat MEMORITZACIO -'+optionX, ' - ' , lletra );
}
const categoriesR = [
  { name: 'Armilla',            image: Farmilla },
  { name: 'Camisa',             image: FCamisa},
  { name: 'Pantalons llargs',   image: Fpantalons },
  { name: 'Pantalons curts',    image: FpantalonsC},
  { name: 'Brusa',              image: Fbrusa},
  { name: 'Americana',          image: Famericana },
  { name: 'Jaqué',              image: Fjaque},
  { name: 'Top',                image: Ftop },
  { name: 'Cosset',             image: Fcosset },
  { name: 'Faldilla llarga',    image: FfaldillaL },
  { name: 'Faldilla curta',     image: Ffaldilles },
  { name: 'Mini Faldilla',      image: FMiniF },
  { name: 'Vestit',             image: Fvestit },
  { name: 'Jaqueta',            image: Fjaqueta },
  { name: 'Casaca',             image: Fcasaca },
  { name: 'Varis',              image: Fvaris },
];
const categoriesC = [
  { name: 'Cinturó',            image: Fcinturo },
  { name: 'Barret',             image: Fbarret },
  { name: 'Pamela',             image: Fpamela },
  { name: 'Boina',              image: Fboina },
  { name: 'Capa',               image: Fcapa },
  { name: 'Tunica',             image: Ftunica },
  { name: 'Abric',              image: Fabric },
  { name: 'Mocador',            image: Fmocador },
  { name: 'Xal',                image: Fxal },
  { name: 'Guants',             image: Fguants },
  { name: 'Animal',            image: Fanimals },
 ];
const categoriesP = [
  { name: 'Dimoni (Pastorets)',            image: Fdimoni },
  { name: 'Àngel (Pastorets)',             image: Fangel },
  { name: 'Personatge (Pastorets)',        image: Fpersonatge},
  { name: 'Pastor (Pastorets)',            image: Fpastor},
];
const handlePantallaChange = (ident) => {
  if (nnom != '') {
    setNgrup(ident);
  
      setSalta(10);
  }
}
 const enrere10 = () => {
 setSalta(0);
} 
const enrere20 = () => {
  setSalta(10);
} 
const endavant10 = () => {
  setSalta(20);
} 
const sacabat = () => {
  navigate('/Generic04'); 
};
const VerifBaixa = () => {
  setShowModal(false);
  setEliminI(null);
}
const VerifReg = () => {
  setShowModalRegA(false);
 
}

const confirmarBaixa = () => {
  if (eliminI) {
    deleteImage(eliminI);
    setEliminI(null);
  }
  setShowModal(false);
};
const ConfirmarBaixaReg = async () => {    
    try {
       const docRef = doc(db, 'SantviStore', 'santviStore_'+c00);     
       await deleteDoc(docRef);
       console.log("Document eliminat correctament");
       const dataB = new Date();
       const any = dataB.getFullYear();
       const mes = String(dataB.getMonth() + 1).padStart(2, '0'); 
       const dia = String(dataB.getDate()).padStart(2, '0');
       const hora = String(dataB.getHours()).padStart(2, '0');
       const minuts = String(dataB.getMinutes()).padStart(2, '0');
       const dataFormatejadaB = `${dia}/${mes}/${any} a les ${hora}:${minuts} `;
       const csvCollection = collection(db, 'SantviLog');
       const batch = writeBatch(db);   
       const newDocRef = doc(csvCollection, `SantviDoc_${primer}`);
       batch.set(newDocRef, {
         C00_ident: primer,
         C01_mail: passMail,
         C02_usuari: passNom,
         C03_clase: localStorage.getItem('M_ident2'),
         C04_nom: nnom,
        
         C05_obra: `Baixa Reg: ${c00}`,
         C06_inici: dataFormatejadaB,
         C07_final: '',
         C08_notes: '',
       });     
       batch.commit().then(() => {        
        //console.log('Dades de baixa guardades a log',primer);
        }).catch((error) => {
          console.error('Error al guardar dades a Firestore:', error);
        });
    } catch (error) {
       console.error("Error eliminant el document: ", error);
    }   
    setShowModalRegA(false);
    navigate('/Generic04');
   }

const marcarImatge = (nom) => {
  setEliminI(nom); 
  setShowModal(true);
};
const marcarImatgeReg = () => {
  setShowModalRegA(true);
 };
 
 const marcarImatgeRegV = () => {
  setNobservacionsOld(nobservacions);
  //console.log(' antic - ', nobservacions)
  setShowModalRegVV(true);
 
}
const VerifRegVNo = () => {
  //console.log('Nou - ', nobservacionsOld)
  setNobservacions(nobservacionsOld);  
  setShowModalRegVV(false);
 
}
const ValidarRevis = async () => {
  const dataC = new Date();
  const any = dataC.getFullYear();
  const mes = String(dataC.getMonth() + 1).padStart(2, '0'); 
  const dia = String(dataC.getDate()).padStart(2, '0');
  const hora = String(dataC.getHours()).padStart(2, '0');
  const minuts = String(dataC.getMinutes()).padStart(2, '0');
  const dataFormatejada = `${dia}/${mes}/${any} a les ${hora}:${minuts} `;
  const Observacionsx = 'Validat per :  '+passNom +' el ' + dataFormatejada;
  setNobservacions(Observacionsx);

  // grava el registre
  const docRef = doc(db, 'SantviStore', 'santviStore_'+c00);  
   await updateDoc(docRef, {    
    c00_codi: c00,
    c01_nom: c01,  
    c02_RMV: localStorage.getItem('M_ident2'),               
    c03_grup: ngrup || "", 
    c04_subg: nsubgrup || "",
    c05_descrip: nnom || "",
    c06_quant: nquant || "",
    c07_Mides: nmides || "",
    c08_HDN: nhdn || '',
    c09_color: ncolor || "",
    c10_ubic: nubic || "",
    c11_obra: nobres || "",
    c12_notes: nnotes || "",
    c13_data: dataFormatejada,
    c14_usu: passNom || "",
    c15_l1: ndibuix || "",
    c16_l2: Observacionsx || "",
    c17_l3: nambient ||"",
    c18_l4: "",
    c19_final: '*****'
    });
          
    localStorage.setItem('M001', c01);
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
    localStorage.setItem('M015', ndibuix); 
    localStorage.setItem('M016', Observacionsx); 
    localStorage.setItem('M017', nambient); 
    //setSalta(30);
    console.log('actualitzat el registre correctament !!!')
const csvCollection = collection(db, 'SantviLog');
    const batch = writeBatch(db);   
    const newDocRef = doc(csvCollection, `SantviDoc_${primer}`);
    
    batch.set(newDocRef, {
      C00_ident: primer,
      C01_mail: passMail,
      C02_usuari: passNom,
      C03_clase: localStorage.getItem('M_ident2'),
      C04_nom: nnom,
      C05_obra: 'Validar  Registre',
      C06_inici: dataFormatejada,
      C07_final: '',
      C08_notes: '',
    });     
    batch.commit().then(() => {     
      // console.log('Dades guardades a Firestore');
     }).catch((error) => {
       console.error('Error al guardar dades a Firestore:', error);
     });  

  //setShowModalReg(false);
 };
return (
  <>
   <JMHeader /> 
   {/*  capsalera genèrica   ------------------------------------*/}   
   <div className="P04R0">
        <span className="brand-title204R0">                  
                Inventari: {tipus1} 
        </span>
   </div>
   <div>  
     <Container className="mt-4">
       <Row className="justify-content-center">
        <Col md={6}>
         <Card>
         <Card.Body>
       {(salta === 0) && (
          <>
          <div className="mt-1RR">                       
                        <textarea
                          className="SVTitulo mt-1 brand-title2"
                          value={nnom}
                          onChangeCapture={canviNom}
                          placeholder={'Entri nom '}
                          rows="1"
                        />
                      &nbsp;&nbsp;  
            <Button className="mb-2" 
                          variant="warning"
                          size='sm'
                          type='button'                                    
                          onClick={sacabat}>
                          enrere  
            </Button> 
          </div>  
          <br></br>                     
          <h4 className="category-title">Peçes de roba</h4>
          <Row className="justify-content-center">
            {categoriesR.map((category, index) => (                
              <Col xs={4} sm={3} md={2} lg={2} className="mb-2" key={index}>
              <Button
                variant="light"
                className="category-button"
                onClick={() => handlePantallaChange(category.name)}
                >
                <img
                  src={category.image}
                  alt={category.name}
                  className="category-image"
                />
                <div className="category-name">{category.name}</div>
              </Button>
              </Col>
              ))}
          </Row>
          <h4 className="category-title">Complements</h4>
          <Row className="justify-content-center">
            {categoriesC.map((category, index) => (                
           <Col xs={4} sm={3} md={2} lg={2} className="mb-2" key={index}>
            <Button
                variant="light"
                className="category-button"
                onClick={() => handlePantallaChange(category.name)}
              >
              <img
                src={category.image}
                alt={category.name}
                className="category-image"
              />
              <div className="category-name">{category.name}</div>
            </Button>
           </Col>
           ))}
          </Row>
            <h4 className="category-title">Pastorets</h4>
          <Row className="justify-content-center">
            {categoriesP.map((category, index) => (                
            <Col xs={4} sm={3} md={2} lg={2} className="mb-2" key={index}>
              <Button
                  variant="light"
                  className="category-button"
                  onClick={() => handlePantallaChange(category.name)}
                >
                <img
                  src={category.image}
                  alt={category.name}
                  className="category-image"
                />
                <div className="category-name">{category.name}</div>
              </Button>
            </Col>
            ))}
          </Row> 
          
       </> 
      )}
    {/*  swalta = 10  entrar c0x i c0x  ----------------------------*/}  
      {(salta === 10) && (
       <>

       <div className="containerAR">
        {categoriesR.map((category, index) => (category.name === ngrup && (       
        <div className="contentAR" key={index}>
          <img src={category.image} alt={category.name}className="category-image2AR" />
          <div className="detailsAR">
           
            <div className="mt-2">
                  <h2 className="SvTitulo">{nnom}</h2>
            </div>              
            <p>Codi : &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{c00}</strong></p>      
            <p>Clase: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{ngrup}</strong></p>
             {(nhdn !='') && (
            <p>Gènere: &nbsp;&nbsp; <strong>{nhdn}</strong></p> )}
            {(ncolor !='') && (
            <p>Color: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{ncolor}</strong></p>)}
            {(ndibuix !='') && (
            <p>Dibuix: &nbsp;&nbsp;&nbsp;&nbsp; <strong>{ndibuix}</strong></p>)}
            {(nmides !='') && (
            <p>Talla: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{nmides}</strong></p>)}
            {(nsubgrup !='') && (
            <p>Elegància: &nbsp; <strong>{nsubgrup}</strong></p>)}
            {(nambient !='') && (
            <p>Ambient:  <strong>{nambient}</strong></p>)}
            {(nubic !='') && (
            <p>Ubicació:  <strong>{nubic}</strong></p>)}
            {(nobres !='' ) && (
            <p>Situació:  <strong>{nobres}</strong></p>)}  
          </div>
        </div>)))}
      </div>
 
      <div className="containerAR">
        {categoriesC.map((category, index) => (category.name === ngrup && (       
        <div className="contentAR" key={index}>
          <img src={category.image} alt={category.name}className="category-image2AR" />
          <div className="detailsAR">
              <div className="mt-2">
                  <h2 className="SvTitulo">{nnom}</h2>
              </div>             
              <p>Codi : &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{c00}</strong></p>      
            <p>Clase: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{ngrup}</strong></p>
             {(nhdn !='') && (
            <p>Gènere: &nbsp;&nbsp; <strong>{nhdn}</strong></p> )}
            {(ncolor !='') && (
            <p>Color: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{ncolor}</strong></p>)}
            {(ndibuix !='') && (
            <p>Dibuix: &nbsp;&nbsp;&nbsp;&nbsp; <strong>{ndibuix}</strong></p>)}
            {(nmides !='') && (
            <p>Talla: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{nmides}</strong></p>)}
            {(nsubgrup !='') && (
            <p>Elegància: &nbsp; <strong>{nsubgrup}</strong></p>)}
            {(nambient !='') && (
            <p>Ambient:  <strong>{nambient}</strong></p>)}
            {(nubic !='') && (
            <p>Ubicació:  <strong>{nubic}</strong></p>)}
            {(nobres !='' ) && (
            <p>Situació:  <strong>{nobres}</strong></p>)}  
         </div>
        </div>)))}
      </div>
 
      <div className="containerAR">
        {categoriesP.map((category, index) => (category.name === ngrup && (       
        <div className="contentAR" key={index}>
          <img src={category.image} alt={category.name}className="category-image2AR" />
          <div className="detailsAR">
             <div className="mt-2">
                  <h2 className="SvTitulo">{nnom}</h2>
              </div>               
              <p>Codi : &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{c00}</strong></p>      
            <p>Clase: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{ngrup}</strong></p>
             {(nhdn !='') && (
            <p>Gènere: &nbsp;&nbsp; <strong>{nhdn}</strong></p> )}
            {(ncolor !='') && (
            <p>Color: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{ncolor}</strong></p>)}
            {(ndibuix !='') && (
            <p>Dibuix: &nbsp;&nbsp;&nbsp;&nbsp; <strong>{ndibuix}</strong></p>)}
            {(nmides !='') && (
            <p>Talla: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{nmides}</strong></p>)}
            {(nsubgrup !='') && (
            <p>Elegància: &nbsp; <strong>{nsubgrup}</strong></p>)}
            {(nambient !='') && (
            <p>Ambient:  <strong>{nambient}</strong></p>)}
            {(nubic !='') && (
            <p>Ubicació:  <strong>{nubic}</strong></p>)}
            {(nobres !='' ) && (
            <p>Situació:  <strong>{nobres}</strong></p>)}  
          </div>
        </div>)))}
      </div>     
       <div className="menu05AR-container">
            <div className="menu05AR-item">
              <button
            className={`menu05AR-button ${selectedG === 'Unisex' ? 'active' : ''}`}
               onClick={toggleMenuG}>
               Gènere: {selectedG} ▼
              </button>      
              {isOpenG && (
                <ul className="menu05AR-dropdown">
                  {["Home", "Dona", "Nen", "Nena", "Unisex"].map((optionG) => (
                  <li key={optionG} onClick={() => DmenuG(optionG)}
                  >
                    {optionG}
                  </li>
                   ))}
                </ul>
              )}
            </div>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <div className="menu05AR-item">
              <button
              className={`menu05AR-button ${selectedC === 'Neutre' ? 'active' : ''}`}
                  onClick={toggleMenuC}>
                Color: {selectedC} ▼
              </button>
              {isOpenC && (
                <ul className="menu05AR-dropdown">
                   {["Blanc", "Negre", "Groc", "Vermell", "Blau",
                     "Taronja", "Verd", "Gris", "Beix", "Marró",
                     "Rosa", "Lila", "Daurat", "Platejat", "Multicolor",'Neutre'
                    ].map((optionC) => (
                  <li key={optionC} onClick={() => DmenuC(optionC)}>
                    {optionC}
                  </li>
                ))}
                </ul>
              )}
            </div>
            &nbsp;&nbsp;&nbsp;
            <div className="menu05AR-item">
              <button
              className={`menu05AR-button ${selectedD === 'Llis' ? 'active' : ''}`}
                onClick={toggleMenuD}>
                Dibuix:{selectedD} ▼
              </button>      
              {isOpenD && (
                <ul className="menu05AR-dropdown">
                  {["Llis", "Ratllat", "A punts", "Estampat", 
                  "Quadres", "Camuflatge"].map((optionD) => (
                  <li key={optionD} onClick={() => DmenuD(optionD)}>
                    {optionD}
                  </li> 
                  ))}
                </ul>
              )}
            </div>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <div className="menu05AR-item">
              <button 
              className={`menu05AR-button ${selectedT === 'Única' ? 'active' : ''}`}
              onClick={toggleMenuT}>
               Talla: {selectedT} ▼
              </button>      
              {isOpenT && (
                <ul className="menu05AR-dropdown">
                  {["Extragran", "Gran", "Mitjana", "Petita","Única"].map((optionT) => (
                  <li key={optionT} onClick={() => DmenuT(optionT)}>
                    {optionT}
                  </li>
                  ))}
                </ul>
              )}
            </div>
            &nbsp;&nbsp;&nbsp;
            <div className="menu05AR-item">
              <button
              className={`menu05AR-button ${selectedE === 'Neutre' ? 'active' : ''}`}
                onClick={toggleMenuE}>
                Elegància: {selectedE} ▼
              </button>      
              {isOpenE && (
                <ul className="menu05AR-dropdown">
                  {["Elegant", "Neutre", "Pobre"].map((optionE) => (
                  <li key={optionE} onClick={() => DmenuE(optionE)}>
                      {optionE}
                  </li>
                  ))}
                </ul>
               )}
            </div> 
            &nbsp;&nbsp;&nbsp;        
          <div className="menu05AR-item">
              <button
              className={`menu05AR-button ${selectedA === 'bàsic' ? 'active' : ''}`}
                onClick={toggleMenuA}>
                Ambient: {selectedA} ▼
              </button>      
              {isOpenA && (
                <ul className="menu05AR-dropdown">
                  {['bàsic',"Medieval", "Modern (XVI-XVIII)", "S.XIX",'Noucentista',
                    'Entreguerres','Guerra freda','Contemporani','Xinès',
                    'Àrab','Fantasia','Pastorets'
                  ].map((optionA) => (
                  <li key={optionA} onClick={() => DmenuA(optionA)}>
                      {optionA}
                  </li>
                  ))}
                </ul>
               )}
            </div>   
            </div>        
          <br></br>    
          <div className="d-flex gap-2 menys-espai">
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <Button className="mt-3 custom-logout-btn small-button" 
              variant="light"
              type='button'                                    
              onClick={enrere10}>
              <i className="fas fa-sign-out-alt">
              </i>  
                   Modif.Clase 
          </Button>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <Button className="mt-3 custom-logout-btn small-button" 
              variant="light"
              type='button'                                    
              onClick={endavant10}>
              <i className="fas fa-sign-out-alt">
              </i>  
                   Següent 
          </Button>
        </div> 
      </>
      )}
        {/*  swalta = 20  entrar c0x i c0x  ----------------------------*/}  
      {(salta === 20 || salta === 30) && (
       <>  
        <div className="mt-2">
                  <h2 className="SvTitulo">{nnom}</h2>
              </div>      
        <div className="containerAR">
          {categoriesR.map((category, index) => (
            category.name === ngrup && (       
              <div className="contentAR" key={index}>
               <img src={category.image} alt={category.name} className="category-image2AR" />
              </div>
            )
          ))}
           {categoriesC.map((category, index) => (
            category.name === ngrup && (       
              <div className="contentAR" key={index}>
               <img src={category.image} alt={category.name} className="category-image2AR" />
              </div>
            )
          ))}
           {categoriesP.map((category, index) => (
            category.name === ngrup && (       
              <div className="contentAR" key={index}>
               <img src={category.image} alt={category.name} className="category-image2AR" />
              </div>
            )
          ))}
          <div className="detailsAR"> 
            <p>Codi : &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{c00}</strong></p>                  
            <p>Clase:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{ngrup}</strong></p>
            {(nhdn !='') && (
            <p>Gènere: &nbsp;&nbsp; <strong>{nhdn}</strong></p> )}
            {(ncolor !='') && (
            <p>Color:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{ncolor}</strong></p>)}
            {(ndibuix !='') && (
            <p>Dibuix:&nbsp;&nbsp;&nbsp;&nbsp;  <strong>{ndibuix}</strong></p>)}
            {(nmides !='') && (
            <p>Talla:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>{nmides}</strong></p>)}
            {(nsubgrup !='') && (
            <p>Elegància: &nbsp; <strong>{nsubgrup}</strong></p>)}
            {(nambient !='') && (
            <p>Ambient: &nbsp; <strong>{nambient}</strong></p>)}
            {(nubic !='' ) && (
            <p>Ubicació: &nbsp; <strong>{nubic}</strong></p>)}
            {(nobres !='') && (
            <p>Situació: &nbsp; <strong>{nobres}</strong></p>)} 
           
            {(salta === 30) && (sipendent) && (
              <div> 
              <p>Quant.:  &nbsp; <strong>{nquant}</strong></p> 
              <p>Notes:   &nbsp; <strong>{nnotes}</strong></p>
              <br></br>
              <p><strong style={{ color: '#FF5733' }}>{nobservacions}</strong></p>
              </div> 
            )}
             {(salta === 30) && (sipendent === false) && (
              <div> 
              <p>Quant.:  &nbsp; <strong>{nquant}</strong></p> 
              <p>Notes:   &nbsp; <strong>{nnotes}</strong></p>
              <br></br>
              <p><strong style={{ color: 'green' }}>{nobservacions}</strong></p>
              </div> 
            )}
          </div>
        </div>     
     </> 
    )}
    {(salta === 20 ) && (
       <>  
    <div className="P03-cap2AR">
        <div className="P03-lin1AR">
        <div className="contenidor-flexAR">
              <label className="nom-textAR" htmlFor="quantitat">Nom</label>
              <textarea
                id="Nom"              
                  className="Icustom-textareaAR"
                  value={nnom}
                  onChange={canviNom}
                  placeholder={nnom}
                  rows='2'
              />
            </div>
          <div className="contenidor-flexAR">
            <label className="nom-textAR" htmlFor="quantitat">Unitats</label>
            <textarea
              id="quantitat"              
                className="Icustom-textareaARQ"
                value={nquant}
                onChange={canviQuant}
              
            />
          </div>
         
          <div className="contenidor-flexAR">
            <label className="nom-textAR" htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              className="Icustom-textareaAR"
              value={nnotes}
              onChange={canviNotes}
              rows="2"
            />
          </div>
          
        </div>
      </div>
      <div className="menu05AR-container">
       
    <div className="menu05AR-container">        
     <div className="menu05AR-container">
      {/* Botó per seleccionar la ubicació (Local/Maquillatge) */}
      <div className="menu05AR-item">
        <button className={`menu05AR-button ${selectedLocation ? 'active' : ''}`} onClick={toggleLocation}>
          Espai : {selectedLocation || 'Selecciona'} ▼
        </button>
        {isOpenLocation && (
          <ul className="menu05AR-dropdown">
            {['Local', 'Maquillatge','Altres'].map((option) => (
              <li key={option} onClick={() => handleLocationSelect(option)}>
                {option}
              </li>
            ))}
          </ul>
        )}
      </div>
      {/* Botó per seleccionar la categoria (Armari/Prestatgeria/Barra) */}
      {selectedLocation && (
        <div className="menu05AR-item">
          <button className={`menu05AR-button ${selectedCategory ? 'active' : ''}`} onClick={toggleCategory}>
            Ubicació: {selectedCategory || 'Selecciona'} ▼
          </button>
          {isOpenCategory && (
            <ul className="menu05AR-dropdown">
              {['Armari','Prestatgeria','Barra','Burra', ''].map((option) => (
                <li key={option} onClick={() => handleCategorySelect(option)}>
                  {option}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Botó per seleccionar el número del 1 al 20 */}
      {selectedCategory && (
        <div className="menu05AR-item">
          <button className={`menu05AR-button ${selectedNumber !== null ? 'active' : ''}`} onClick={toggleNumber}>
            Nivell: {selectedNumber !== null ? selectedNumber : 'Selecciona'} ▼
          </button>
          {isOpenNumber && (
            <ul className="menu05AR-dropdown">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
                <li key={num} onClick={() => handleNumberSelect(num)}>
                  {num}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      </div>
     </div>
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <div className="menu05AR-item">
              <button
               className={`menu05AR-button ${selectedZ === 'Emmagatzemat' ? 'active' : ''}`}
                  onClick={toggleMenuZ}>
                Situació: {selectedZ} ▼
              </button>      
              {isOpenZ && (
                <ul className="menu05AR-dropdown">
                  {["Emmagatzemat","En obra de Centre","Lloguer extern"].map((optionZ) => (
                  <li key={optionZ} onClick={() => DmenuZ(optionZ)}>
                    {optionZ}
                  </li>
                  ))}
                </ul>
              )}
             </div>
           </div>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <div className="d-flex gap-2 menys-espai">
                 <Button className="mb-2" 
                     variant="warning"
                     size='sm'
                     type='button'                                    
                     onClick={enrere20}>
                  
                         Enrere
                 </Button> 
                 <Button className="mb-2" 
                         variant="primary"
                         size='sm'
                         type='button'                                    
                         onClick={modiDoc}>
                         Confirma Modificació
                 </Button>
                       
         </div>
      </>
    )}    
  {/*  swalta = 30  ???????entrar c0x i c0x  ---------------------------- */}  
    {salta === 30 && (
      <>    
           {(memoryN !== '')  && (
                <>
                <div>
                  <div className='P03-lin1'> 
                  Mem. : {memoryN} - {memoryL}
                  </div>
                </div>
                </>
               )}
      <br></br>
      <div className="d-flex gap-2 menys-espai">
      {qfotos === 0 && (
        <>
      <Button className="mb-2" 
                   variant="warning"
                   size='sm'
                    type='button'
                    onClick={sacabat}>                              
                      Enrere 
       </Button>  
       <Button className="mb-2" 
                    variant="primary"
                    size='sm'
                    type='button'
                    onClick={() => setQfotos(1)}>                                
                      Alta Imatges 
       </Button> 
       <Button className="mb-2" 
                   variant="primary"
                   size='sm'
                    type='button'
                    onClick={() => setSalta(10)}>                             
                      Modificar  
       </Button>
       {(memoryN !== '') && (
        <>
        <Button className="mb-2" 
                     variant="primary"
                     size='sm'
                      type='button'
                      onClick={marcarImatgeRegG}>                             
                      Global 
         </Button>   
        <Modal show={showModaG} onHide={VerifGlobal}>
          <Modal.Header closeButton>
            <Modal.Title>Confirmar Modificació Global</Modal.Title>
          </Modal.Header>
          <Modal.Body>
                 {memoryN} = {memoryL}              
          </Modal.Body>
          <Modal.Body>                 
                         Estàs segur ?
          </Modal.Body>
          <Modal.Footer>
              <Button variant="secondary" onClick={VerifGlobal2}>
                         Cancel·lar
              </Button>
              <Button                     
                  onClick={Global}>                         
                         Fer Modificació Global
              </Button>
          </Modal.Footer>
        </Modal>
        </>
       )}
       {sipendent && (
         <>
         <Button className="mb-2" 
                     variant="primary"
                     size='sm'
                      type='button'
                      onClick={marcarImatgeRegV}>                             
                      Validar 
         </Button>        
            <Modal show={showModalRegVV}>
            <Modal.Header closeButton>
              <Modal.Title>Confirmar Validació del registre</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                    Estàs segur ?
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={VerifRegVNo}>
                    Cancel·lar
              </Button>
              <Button                     
                      onClick={ValidarRevis}>                         
                     Validar Registre
              </Button>
            </Modal.Footer>
          </Modal>
          </>
      )}
       {elements.length === 0  && (
        <>
       <Button className="mb-2" 
                   variant="primary"
                   size='sm'
                    type='button'
                    onClick={marcarImatgeReg}>                             
                      Eliminar registre
       </Button>        
          <Modal show={showModalRegA} onHide={VerifReg}>
          <Modal.Header closeButton>
            <Modal.Title>Confirmar Eliminació Registre</Modal.Title>
          </Modal.Header>
          <Modal.Body>
                  Estàs segur ?
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={VerifReg}>
                  Cancel·lar
            </Button>
            <Button                     
                    onClick={ConfirmarBaixaReg}>                         
                   Eliminar Registre
            </Button>
          </Modal.Footer>
        </Modal>
        </>
       )} 
       </>
       )} 
       </div>
       <div className="M4thumbnail-container">
      
        {elements.map((element, idx) => (
          <div key={idx} className="M4thumbnail-wrapper">
            <LazyLoadImage
                    src={element.url}
                    className="M4thumbnail-image"
                    alt={`Miniatura ${idx}`}
                    effect="blur"
            />
            {qfotos === 0 && (
              <>              
              <Button 
                       className="mb-2" 
                       variant="primary"
                       size='sm' 
                       type="button"
                       onClick={() => marcarImatge(element.name)}>                       
                           Eliminar Imatge  
              </Button>
              <Modal show={showModal} onHide={VerifBaixa}>
                <Modal.Header closeButton>
                  <Modal.Title>Confirmar Eliminació</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                        Estàs segur ?
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="secondary" onClick={VerifBaixa}>
                        Cancel·lar
                  </Button>
                  <Button                     
                          onClick={confirmarBaixa}>                         
                         Eliminar Imatge
                  </Button>
                </Modal.Footer>
              </Modal>
            </>
            )}
          </div>
         ))}
         </div>
         <div>
         {qfotos > 0 && (
           <>           
             <div>
                    <input
                      className="ImP02-buto"
                      type="file"
                      onChange={handleFileChange}
                    />
             </div>
                {fileA  && (
                 <div className="d-flex gap-2 menys-espai">
                    <Button className="mb-2" 
                          variant="primary"
                          size='sm'
                          type='button'
                          onClick={uploadImage}>
                             Acceptar foto
                    </Button>
                  </div>
                )}
                  <div>
                    <Button className="mb-2" 
                          variant="warning"
                          size='sm'
                          type='button'
                          onClick={() => setQfotos(0)}>
                             enrere
                    </Button>
                  </div>
                  </>
               )} 
               </div>
        </>
       )}
       </Card.Body>
      </Card>
     </Col>
    </Row>
    </Container>
   </div>
  );    
  </>  
)};