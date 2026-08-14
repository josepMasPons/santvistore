// --- REVISAT VERSIO 6   10/03/2025  ---------------
//  *************** ESPECIFIC PER ROBA  **************

import React, { useEffect, useState } from 'react';
import {Button, Container, Row, Col, Card,} from "react-bootstrap";
import "./Pantalla05.css";
import { ref as refCar, listAll, getDownloadURL, uploadBytesResumable } from 'firebase/storage'; 
import 'react-lazy-load-image-component/src/effects/blur.css';
//import 'bootstrap/dist/css/bootstrap.min.css';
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
import Fanimals     from "../imatges/Fanimals.jpg";

import Fdimoni     from "../imatges/Fdimoni.jpg";
import Fangel     from "../imatges/Fangel.jpg";
import Fpastor     from "../imatges/Fpastor.jpg";
import Fpersonatge     from "../imatges/Fpersonatge.jpg";

import JMHeader from "./JMHeader";
import { doc, updateDoc, 
          getDoc, setDoc,
          getDocs, collection, 
          query, orderBy, writeBatch,
          limit  } from 'firebase/firestore'; 
 
import { deleteObject } from 'firebase/storage'; 
import { useNavigate } from 'react-router-dom';
export default function Vestuari05() {
const navigate=useNavigate();

const [selectedLocation, setSelectedLocation] = useState('Local');
const [selectedCategory, setSelectedCategory] = useState('Armari');
const [selectedNumber, setSelectedNumber] = useState(1);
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
    setSelectedU
      (`${selectedLocation} ${selectedCategory} ${selectedNumber}`);
    setIsOpenU(false);
    setNubic
      (`${selectedLocation} ${selectedCategory} ${selectedNumber}`);
  }, [selectedLocation,selectedCategory,selectedNumber]);
  
  const [selectedG, setSelectedG] = useState('Unisex');
  const [selectedC, setSelectedC] = useState('Neutre');
  const [selectedD, setSelectedD] = useState('Llis');
  const [selectedT, setSelectedT] = useState('Única');
  const [selectedE, setSelectedE] = useState('Neutre');
  const [selectedA, setSelectedA] = useState('bàsic');
  const [selectedZ, setSelectedZ] = useState('Emmagatzemat');
  const [selectedU, setSelectedU] = useState('Local');

  const [isOpenG, setIsOpenG] = useState(false);
  const [isOpenC, setIsOpenC] = useState(false);  
  const [isOpenD, setIsOpenD] = useState(false);
  const [isOpenT, setIsOpenT] = useState(false);  
  const [isOpenE, setIsOpenE] = useState(false);
  const [isOpenA, setIsOpenA] = useState(false);
  const [isOpenU, setIsOpenU] = useState(false);
  const [isOpenZ, setIsOpenZ] = useState(false);
  
  const [file, setFile] = useState(null);
  const [media, setMedia] = useState({grup1: {fotos: []}});
  const [urlw, setUrlw] = useState('');  
  const [passMail, setPassMail] = useState(localStorage.getItem('PassMail'));
  const [passNom,   setPassNom]  = useState(localStorage.getItem('PassNom'));
  const [tipus1, setTipus1] = useState(localStorage.getItem('M_ident'));
  const [tipus2, setTipus2] = useState(localStorage.getItem('M_ident2'));  
  const [c00, setC00] = useState(9000);
  const [c01, setC01] = useState(9000);
  const [c02, setC02] = useState('X');  
  const [elements, setElements] = useState([]);
  const [primer, setPrimer] = useState('99000');
  
  const [nhdn, setNhdn]         = useState('Unisex');
  const [ncolor, setNcolor]     = useState('Neutre');
  const [ndibuix, setNdibuix]   = useState('Llis');
  const [nmides, setNmides]     = useState('Única');  
  const [nambient, setNambient] = useState('bàsic');
  const [nubic, setNubic]       = useState('Local');
  const [nobres, setNobres]     = useState('Emmagatzemat');
  
  const [ngrup, setNgrup]       = useState(''); 
  const [nsubgrup, setNsubgrup] = useState('Neutre');
  const [nnom, setNnom]         = useState('');
  const [nquant, setNquant]     = useState('1'); 
  const [nnotes, setNnotes]      = useState('');   
  //const [nobservacions, setNobservacions]   = useState('Pendent Validar');
  const [salta, setSalta] = useState (0); 
  const [saltaA, setSaltaA] = useState (0);   
    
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
      const fetchAllMediaI = async () => {
        try {
          const colRef = collection(db, 'SantviStore');
          const q = query(colRef, orderBy("c01_nom", "desc"), limit(1));
          const querySnapshot = await getDocs(q);
    
          let lastC00 = 0;
          querySnapshot.forEach((doc) => {
            lastC00 = doc.data().c01_nom;
          });
          lastC00 = parseInt(lastC00, 10); // Convertim a enter
          if (!isNaN(lastC00)) {
              setC00(lastC00 + 1); 
              setC01(lastC00 + 1);  
          } else {
               console.log("El valor de lastC00 no és numèric.");
           }
          setC02(localStorage.getItem('M_ident2')); 
          console.log('ultim registre',lastC00 )
        } catch (error) {
          console.error('Error en obtenir l\'últim c00:', error);
        }
      };    
      fetchAllMediaI(); 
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
  const handleSelect = (selectedIndex) => { 
    setUrlw(elements[selectedIndex].url);    
    const selectedType = elements[selectedIndex].type;
   };
const canviQuant = (event) => {
  if (event.target.value !== ' ' ) {
    setNquant(event.target.value)   
  }
  else {
    setNquant('1'); 
  }
};
const altaDoc = async () => {
  const docRef = doc(db, 'SantviStore', 'santviStore_' + c00);
  try {
    const docSnapshot = await getDoc(docRef);
    const dataC = new Date();
    const any = dataC.getFullYear();
    const mes = String(dataC.getMonth() + 1).padStart(2, '0'); 
    const dia = String(dataC.getDate()).padStart(2, '0');
    const hora = String(dataC.getHours()).padStart(2, '0');
    const minuts = String(dataC.getMinutes()).padStart(2, '0');
    const dataFormatejada = `${dia}/${mes}/${any} a les ${hora}:${minuts} `;
    const Observacions = 'Pendent Validar Alta de  '+passNom +' el ' + dataFormatejada;
    if (docSnapshot.exists()) {
      console.error('El document ja existeix.',c00);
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
      c06_quant: nquant || "1",
      c07_Mides: nmides || "",
      c08_HDN: nhdn || '',
      c09_color: ncolor || "",
      c10_ubic: nubic || "",
      c11_obra: nobres || "",
      c12_notes: nnotes || "",
      c13_data: dataFormatejada,
      c14_usu: passNom || "",
      c15_l1: ndibuix || "",
      c16_l2: Observacions,
      c17_l3: nambient ||"",
      c18_l4: "",
      c19_final: '*****'
    });    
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
    localStorage.setItem('M015', ndibuix); 
    localStorage.setItem('M016', Observacions); 
    localStorage.setItem('M017', nambient); 
    console.log('Document creat correctament.' + localStorage.getItem('M_ident2'));
    
    const csvCollection = collection(db, 'SantviLog');
    const batch = writeBatch(db);   
    const newDocRef = doc(csvCollection, `SantviDoc_${primer}`);
    
    batch.set(newDocRef, {
      C00_ident: primer,
      C01_mail: passMail,
      C02_usuari: passNom,
      C03_clase: localStorage.getItem('M_ident'),
      C04_nom: nnom,      
      C05_obra: `Alta Reg : ${c00}`,
      C06_inici: dataFormatejada,
      C07_final: '',
      C08_notes: '',
    });     
    batch.commit().then(() => {
      // console.log('Dades guardades a Firestore');
     }).catch((error) => {
       console.error('Error al guardar dades a Firestore:', error);
     });
   
   

    setSalta(30);
    setSaltaA(0);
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
//const canviObservacions = (event) => {
//  setNobservacions(event.target.value); 
//};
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
    const grup1Path = `santviStore/${localStorage.getItem('M_ident')}/${c02}-${c01}`;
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
  setSaltaA(1);
  //uploadImage();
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
  if (!file || !(file instanceof Blob)) {
    console.error('No s\'ha seleccionat cap imatge o el fitxer no és vàlid.');
    return;
  }
  try {
    // Redimensiona la imatge abans de pujar-la
    const resizedImageBlob = await resizeImage(file, 1000, 2000);
    const resizedImageFile = new File([resizedImageBlob], file.name, { type: 'image/jpeg' });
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
  console.log('seleccionat Ambient -'+optionA);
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
  { name: 'Mini aldilla',       image: FMiniF },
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
      console.log('actua el butó!!!! - '+ ident)
      /*
      setSelectedG('Unisex');   
      setSelectedC('Neutre');   
      setSelectedD('Llis');   
      setSelectedT('Única');  
      setSelectedE('Neutre');
      setSelectedA('bàsic');   
      setSelectedU('Ubicació'); 
      setSelectedZ('Emmagatzemat');
      */
      setNgrup(ident);
      /*      
      setNsubgrup('Neutre');
      setNquant('');
      setNmides('Única');
      setNhdn('Unisex');
      setNcolor('Neutre');
      setNdibuix('Llis');
      setNubic('');
      setNobres('');
      setNnotes('');
      */
      setSalta(10);
  }
}
 const enrere10 = () => {
  /* setSelectedG('Unisex');   
  setSelectedC('Neutre');   
  setSelectedD('Dibuix');   
  setSelectedT('Única');  
  setSelectedE('Neutre');  
  setSelectedA('bàsic');  
  setSelectedU('Ubicació'); 
  setSelectedZ('Emmagatzemat');
  */
  setSalta(0);
} 
const enrere20 = () => {
  
 /*setSelectedU('Ubicació');*/ 
  /*setSelectedZ('Emmagatzemat');*/
 
  setSalta(10);
} 
const endavant10 = () => {
   /* setSelectedU('Ubicació'); */ 
  /*setSelectedZ('Emmagatzemat');*/
  setSalta(20);
} 
const sacabat = () => {
  navigate('/Generic04'); 
};
return (
  <>
   <JMHeader /> 
   {/*  capsalera genèrica   ------------------------------------*/} 
   <div >
                <span className="brand-title204R">                  
                Inventari: {tipus1} 
                </span>
   </div>  
     <div>  
    <Container className="mt-4">
     <Row className="justify-content-center">
      <Col md={6}>
       <Card>
        <Card.Body>
    {/*  -----------    salta === 0 --------------------------  */}
         {(salta === 0) && (
          <>
          <div className="mt-1RR">                       
                        <textarea
                          className="SVTituloRR mt-1RR brand-title2"
                          value={nnom}
                          onChangeCapture={canviNom}
                          placeholder={'entri el nom '}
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
            <Col xs={4} sm={3} md={2} lg={2} className="mb-2" 
                 key={index}>
          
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
        
          <br></br>
       </> 
      )}
  {/* -------- swalta = 10  20 I 30  ----------------------------*/}  
    {(salta === 10 || salta === 20 || salta === 30) && (
       <>
       {/* ---------- categoria  R  ----------- */}  
        <div className="containerAR">
        {categoriesR.map((category, index) => (category.name === ngrup && (       
        <div className="contentAR" key={index}>
          <img src={category.image} alt={category.name}className="category-image2AR" />
          <div className="detailsAR">
            <div className="inventari-requadre">     
                <span className="brand-title2">{nnom}</span>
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
            <p>Utilitzac.:  <strong>{nobres}</strong></p>)}  
            {(salta === 30) && (
              <div>
                 <p>Quant.:  &nbsp; <strong>{nquant}</strong></p> 
                 <p>Notes:   &nbsp; <strong>{nnotes}</strong></p>  
               {/*  <p>Observ.: &nbsp; <strong>{nobservacions}</strong></p> */}
              </div> 
            )}
          </div>
        </div>)))}
      </div>
     
         {/* ---------- categoria  C  ----------- */}  
      <div className="containerAR">
        {categoriesC.map((category, index) => (category.name === ngrup && (       
        <div className="contentAR" key={index}>
          <img src={category.image} alt={category.name}className="category-image2AR" />
          <div className="detailsAR">
            <div className="inventari-requadre">     
                <span className="brand-title2">{nnom}</span>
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
            <p>Utilitzac.:  <strong>{nobres}</strong></p>)}  
            {(salta === 30) && (
              <div>
                 <p>Quant.:  &nbsp; <strong>{nquant}</strong></p> 
                 <p>Notes:   &nbsp; <strong>{nnotes}</strong></p>                   
                 {/*  <p>Observ.: &nbsp; <strong>{nobservacions}</strong></p> */}
              </div> 
            )}
          </div>
        </div>)))}
      </div>
       {/* ---------- categoria  P  ----------- */}  
      <div className="containerAR">
        {categoriesP.map((category, index) => (category.name === ngrup && (       
        <div className="contentAR" key={index}>
          <img src={category.image} alt={category.name}className="category-image2AR" />
          <div className="detailsAR">
            <div className="inventari-requadre">     
                <span className="brand-title2">{nnom}</span>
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
            <p>Utilitzac.:  <strong>{nobres}</strong></p>)}  
            {(salta === 30) && (
              <div>
                 <p>Quant.:  &nbsp; <strong>{nquant}</strong></p> 
                 <p>Notes:   &nbsp; <strong>{nnotes}</strong></p>  
               {/*  <p>Observ.: &nbsp; <strong>{nobservacions}</strong></p> */}
              </div> 
            )}
          </div>
        </div>)))}
       
      </div>
     </> 
      )}
    {/*  swalta = 10  entrar c0x i c0x  ----------------------------*/}  
      {(salta === 10) && (
       <>     
      <div className="menu05AR-container">
      <div className="menu05AR-item">
        <button
            className={`menu05AR-button ${selectedG === 'Unisex' ? 'active' : ''}`}
               onClick={toggleMenuG}>
               Gènere : {selectedG} ▼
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
      &nbsp;&nbsp;&nbsp;
      <div className="menu05AR-item">
          <button
              className={`menu05AR-button ${selectedC === 'Neutre' ? 'active' : ''}`}
                  onClick={toggleMenuC}>
                  Color : {selectedC} ▼
          </button>
              {isOpenC && (
                <ul className="menu05AR-dropdown">
                   {["Blanc", "Negre", "Groc", "Vermell", "Blau",
                     "Taronja", "Verd", "Gris", "Beix", "Marró",
                     "Rosa", "Lila", "Daurat", "Platejat", "Multicolor","Neutre"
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
                Dibuix : {selectedD} ▼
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
      &nbsp;&nbsp;&nbsp;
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
          <Button className="mb-2" 
              variant="warning"
              size='sm'
              type='button'                                    
              onClick={enrere10}>
                 enrere  
          </Button>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <Button className="mb-2" 
              variant="primary"
              size='sm'
              type='button'                                    
              onClick={endavant10}>
                Següent 
          </Button>
        </div> 
      </>
      )}
        {/*  swalta = 20  entrar c0x i c0x  ----------------------------*/}  
 
    {(salta === 20 ) && (
       <>  
    <div className="P03-cap2AR">
        <div className="P03-lin1AR">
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
     &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <div className="menu05AR-item">
              <button
               className={`menu05AR-button ${selectedZ === 'Emmagatzemat' ? 'active' : ''}`}
                  onClick={toggleMenuZ}>
                Utilització: {selectedZ} ▼
              </button>      
              {isOpenZ && (
                <ul className="menu05AR-dropdown">
                  {["Emmagatzemat","En obra de Centre","Llogat extern"].map((optionZ) => (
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
                         onClick={altaDoc}>
                          Confirma Alta
                 </Button>                       
         </div>
      </>
    )}    
  {/*  swalta = 30  ???????entrar c0x i c0x  ----------------------------*/}  
    {salta === 30 && (
      <div className="IcolorPhoto">
       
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
        
            <Button className="mb-2" 
                             variant="primary"
                             size='sm'
                             type='button'                                    
                             onClick={sacabat}>
                          fi alta
            </Button> 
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
               </div>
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
)};