import React, { useEffect, useRef,useState } from 'react';
import {Button, Container, Modal, Row, Col, Card} from "react-bootstrap";
import "./Pantalla05.css";
import { ref as refCar, listAll, getDownloadURL, uploadBytesResumable } from 'firebase/storage'; 
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {storageCar, db } from '../firebaseLoc'; 
import { LazyLoadImage } from 'react-lazy-load-image-component';
import Usac        from "../imatges/Usac.jpg";
import Utelefon    from "../imatges/Utelef.jpg";
import Umaletes    from "../imatges/Umaletes.jpg";
import Utecno      from "../imatges/Utecno.jpg";
import Uterror     from "../imatges/Uterror.jpg";
import Umanta      from "../imatges/Umantes.jpg";
import Ucanti      from "../imatges/Ucanti.jpg";
import Usafata     from "../imatges/Usafata.jpg";
import Uarma       from "../imatges/Uarmes.jpg";
import Uquadre     from "../imatges/Uquadre.jpg";
import Urellotge   from "../imatges/Urellotges.jpg";
import Ucoixin     from "../imatges/Ucoixins.jpg";
import Ullibre     from "../imatges/Ullibres.jpg"; 
import Ucuina      from "../imatges/Ucuina.jpg";
import Uvidre      from "../imatges/Uvidre.jpg";
import Uceramica   from "../imatges/Uceramica.jpg";
import Ualtres     from "../imatges/Fvaris.jpg";
import Ujardineria from "../imatges/Ujardineria.jpg";
import Uparaigues  from "../imatges/Uparaigues.jpg";
import Upastor     from "../imatges/Fpastor.jpg";
import JMHeader from "./JMHeader";
import { doc, updateDoc, deleteDoc,
          getDoc, setDoc,
          getDocs, collection, 
          query, orderBy, writeBatch,
          limit  } from 'firebase/firestore'; 
import { deleteObject } from 'firebase/storage'; 
import { useNavigate } from 'react-router-dom';
import { FaSlidersH } from 'react-icons/fa';
import { FaHeartPulse } from 'react-icons/fa6';
import { BsDatabaseDown } from 'react-icons/bs';
import { PiThermometerSimpleFill } from 'react-icons/pi';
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
  const [showModalRegVV, setShowModalRegVV] = useState(false);
  const [showModalRegA, setShowModalRegA] = useState(false);
  const [sipendent, setSipendent] = useState(false);
  const [isEditing, setIsEditing] = useState(false); 
  const inputRef = useRef(null); 
    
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
      if (nambient === '')       
      {
       setNambient('Emmagatzemat');
       setSelectedA('Emmagatzemat');
      }  
    }, [nambient]);   
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.setSelectionRange(0, 0); // Mou el cursor al principi
    }
  }, [selectedE]); 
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
            console.log('num reg.  -',y)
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
      C03_clase: localStorage.getItem('M_ident'),
      C04_nom: nnom,
      C05_obra: `Mod. Reg : ${c00}`,
     
      C06_inici: dataFormatejada,
      C07_final: '',
      C08_notes: '',
    });     
    batch.commit().then(() => {
      //   console.log('Dades guardades a Firestore' , primer-10);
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
const handleChange = (event) => {
  // Converteix la lletra a majúscula
  setSelectedE(event.target.value.toUpperCase());
  setNsubgrup(event.target.value.toUpperCase());
  console.log('seleccionat UBICACIO -');
};
const toggleEditing = () => {
  setIsEditing(true);  // Activa l'edició quan es fa clic al botó
};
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
  console.log('seleccionat UTILITZACIÓ -'+optionZ);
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
  console.log('seleccionat Situació -'+optionA);
}
const categoriesR = [
  { name: 'Sac,cistell..',      image: Usac },
  { name: 'Telèfon',            image: Utelefon},
  { name: 'Maleta',             image: Umaletes },
  { name: 'Tecnologìa',         image: Utecno},
  { name: 'Terror',             image: Uterror},
  { name: 'Tela,Manta..',       image: Umanta},
  { name: 'Canti,Gerro..',      image: Ucanti },
  { name: 'Safata,Plata',       image: Usafata},
  { name: 'Arma',               image: Uarma },
  { name: 'Marc,Quadre',        image: Uquadre },
  { name: 'Rellotge',           image: Urellotge },
  { name: 'Coixí',              image: Ucoixin },
  { name: 'Llibre',             image: Ullibre },
  { name: 'Estri Cuina',        image: Ucuina },
  { name: 'Vidre',              image: Uvidre },
  { name: 'Ceràmica',           image: Uceramica },
  { name: 'Jardineria',         image: Ujardineria },
  { name: 'paraigues..',        image: Uparaigues},
  { name: 'Pastorets',          image: Upastor },
  { name: 'Altre',              image: Ualtres },
];


const handlePantallaChange = (ident) => {
  if (nnom != '') {
    setNgrup(ident);
  
      setSalta(20);
  }
}

const enrere20 = () => {
  setSalta(0);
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
         C03_clase: localStorage.getItem('M_ident'),
         C04_nom: nnom,
         C05_obra: `Baixa.Reg : ${c00}`,
        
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
      C03_clase: localStorage.getItem('M_ident'),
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
          <h4 className="category-title">Material Utillatge</h4>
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
       </> 
      )}
   
        {/*  swalta = 20  entrar c0x i c0x  ----------------------------*/}  
      {(salta === 20 || salta === 30) && (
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
            <br></br>
            <p>Armari : &nbsp; <strong>{nsubgrup}</strong></p>
            <p>Nivell :  <strong>{nubic}</strong></p>
            <br></br>
            <p>Conservació :  <strong>{nobres}</strong></p>   
            <p>Situació :  <strong>{nambient}</strong></p> 
            
          </div>
        </div>)))}        
        </div>     
     </> 
    )}
   {(salta === 20 ) && (
        <>
        <div className="menu05AR-container">          
        <div className="menu05AR-item">
        <button
          className={`menu05AR-button ${selectedE ? 'A' : ''}`}
          onClick={toggleEditing}
        >
          Armari : {selectedE || 'Seleccionar'} ▼
        </button>
        {isEditing && (
          <input
            className="letter-input"
            type="text"
            value={selectedE}
            maxLength={1}  
            onChange={handleChange}
            onBlur={() => setIsEditing(false)} 
            autoFocus
            dir="ltr" 
            ref={inputRef}  
            style={{ textAlign: 'left' }}
                    
          />
        )}
        </div>
      <div className="menu05AR-item">
          <button
                className={`menu05AR-button ${selectedU === 'Superior' ? 'active' : ''}`}
                onClick={toggleMenuU}>
                Nivell: {selectedU} ▼
          </button>      
              {isOpenU && (
                <ul className="menu05AR-dropdown">
                  {['Superior',"Inferior"].map((optionU) => (
                  <li key={optionU} onClick={() => DmenuU(optionU)}>
                      {optionU}
                  </li>
                  ))}
                </ul>
               )}
          </div> 
          <div className="menu05AR-item">          
            <button
               className={`menu05AR-button ${selectedZ === 'Bon estat' ? 'active' : ''}`}
                  onClick={toggleMenuZ}>
                Conservació : {selectedZ} ▼
            </button>      
              {isOpenZ && (
                <ul className="menu05AR-dropdown">
                  {["Bon estat","Nou","Brut","Malmés","En reparació" 
                   ].map((optionZ) => (
                  <li key={optionZ} onClick={() => DmenuZ(optionZ)}>
                    {optionZ}
                  </li>
                  ))}
                </ul>
              )}
            </div>            
          <div className="menu05AR-item">
             <button
                className={`menu05AR-button ${selectedA === 'Emmagatzemat' ? 'active' : ''}`}
                onClick={toggleMenuA}>
                Situació : {selectedA} ▼
             </button>      
               {isOpenA && (
                <ul className="menu05AR-dropdown">
                  {['Emmagatzemat','En obra de centre','Lloguer Extern'
                  ].map((optionA) => (
                  <li key={optionA} onClick={() => DmenuA(optionA)}>
                      {optionA}
                  </li>
                  ))}
                </ul>
               )}
            </div>        
            </div>         
         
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
                  className="Icustom-textareaAR"
                  value={nquant}
                  onChange={canviQuant}
                  placeholder={nquant}
                  rows='2'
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
            <div className="d-flex gap-3 menys-espai">
                   <Button className="mb-2" 
                       variant="primary"
                       size='sm'
                       type='button'                                    
                       onClick={enrere20}>
                      Modif. clase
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
                    onClick={() => setSalta(20)}>                             
                      Modificar  
       </Button> 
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
                 <div className="d-flex gap-3 menys-espai">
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