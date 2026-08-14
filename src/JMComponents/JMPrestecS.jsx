//  ********** Solicitut prestec *****************
import "./Generic04.css";
import React, { useEffect, useState } from "react";
import { Form, Button, Container, Row,Nav, Navbar, Col, Card} from "react-bootstrap";
import { ref as refCar, listAll, getDownloadURL } from 'firebase/storage'; 
import { collection, query, where, getDocs } from 'firebase/firestore'; 
import logoR from '../imatges/imatge00.jpg';
import { storageCar, db } from '../firebaseLoc'; 
import { useNavigate } from "react-router-dom";
import logoSV from "../assets/logoSV.png"; 
import JMHeader from "./JMHeader";
import { BsDatabase } from "react-icons/bs";
import 'react-lazy-load-image-component/src/effects/blur.css';
import { LazyLoadImage } from 'react-lazy-load-image-component';

function JMPrestec() {
  const [usuari, setUsuari] = useState(localStorage.getItem('PassMail') || '');
  const [nom, setNom] = useState(localStorage.getItem('PassNom') || '');
  const [password, setPassword] = useState(localStorage.getItem('PassWord') || '');
  const navigate=useNavigate();
  const [tipus1, setTipus1] = useState(localStorage.getItem('M_ident'));
  const [tipus2, setTipus2] = useState(localStorage.getItem('M_ident2'));
  const [parts, setParts] = useState(1);
  const [paraulax, setParaulax] = useState('');
  const [dataI, setDataI] = useState([]);
  const [imageUrls, setImageUrls] = useState([]); 
  const [filaSel, setFilaSel] = useState(null);
  const [text, setText] = useState(' ');
  const [itemsPerPage, setItemsPerPage] = useState(1500);
  const [xopc, setXopc] = useState('A');  
  //const [numpz, setNumpz] = useState('0000');
  //const [nompz, setNompz] = useState(''); 
  const currentItems=dataI.slice(0, itemsPerPage);
  const emptyRows = itemsPerPage - currentItems.length;
const paddedItems = [...currentItems, ...Array(emptyRows).fill({ nom: '.', DNI: ' ', numero: 'empty' })];
  const removeAccents = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };
  useEffect(() => {
      fetchFirestoreData();
      const anularReturn = (event) => {
        event.preventDefault();
        if (window.history.state && window.history.state.preventExit) {
          navigate(0);
        }
      }
      window.history.pushState({preventExit: true},'');
      window.addEventListener('popstate',anularReturn);
      //console.log('Useeffect de navigate -', navigate);
      return () => {
        window.removeEventListener('popstate',anularReturn);
        window.history.replaceState(null,'');
      }
     
    }, [navigate]);
  
 useEffect(() => {
  const fetchData = async () => {
    try {
      const presSnapshot = await getDocs(collection(db, 'SantviPres'));
      const presData = presSnapshot.docs.map(doc => {
        const d = doc.data();
        return {          
          tipus: d.p00_tipus || '',
          numero: d.p01_numero || '',
          nom: d.p08_nom || '',
          inici: d.p02_inici || '',
          final: d.p03_final || '',
          notes: d.p05_notes || '',
          observ: d.p09_observ || '',
          DNI: d.p07_DNI || '',
          soci: d.p07_soci || '',
          situacio: d.p10_situacio || ''
        };
      });

      const keyword = removeAccents(paraulax.trim().toLowerCase());
      const tipusUser = localStorage.getItem('M_ident2');

      const filtered = presData.filter(item =>
        item.tipus.includes(tipusUser) &&
        (
          removeAccents((item.numero || '').toString()).includes(keyword) ||
          removeAccents((item.notes || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.nom || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.observ || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.DNI || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.soci || '').toLowerCase()).includes(keyword)
        )
      );

      const storeSnapshot = await getDocs(collection(db, 'SantviStore'));
      const storeMap = {};
      storeSnapshot.forEach(doc => {
        const d = doc.data();
        storeMap[d.c00_codi] = {
          descripcio: d.c05_descrip,
          imatge: d.c01_nom,
          RMV: d.c02_RMV
        };
      });

      const enriched = filtered.map(item => {
        const info = storeMap[Number(item.numero)] || {};
        return {
          ...item,
          descripcio: info.descripcio || '',
          imatge: info.imatge || '',
          RMV: info.RMV || ''
        };
      });

      setDataI(enriched);
    } catch (error) {
      console.error("Error carregant dades:", error);
    }
  };

  if (paraulax !== '') fetchData();
}, [paraulax]);

useEffect(() => {
  const fetchImages = async () => {
    const enrichedWithUrls = await Promise.all(
      dataI.map(async (item) => {
        if (!item.RMV || !item.imatge) {
          return { ...item, imageUrl: null };
        }

        const path = `santviStore/${tipus1}/${item.RMV}-${item.imatge}`;
        const imgRef = refCar(storageCar, path);
        console.log('path------ ', path)
        try {
          const list = await listAll(imgRef);
          if (list.items.length > 0) {
            const url = await getDownloadURL(list.items[0]);
           // console.log('imatge url - ', url)
            return { ...item, imageUrl: url };
          }
        } catch (err) {
          console.warn('Error carregant imatge:', err);
        }

        return { ...item, imageUrl: null };
      })
    );

    setDataI(enrichedWithUrls);
  };
  //fetchImages();
   if (dataI.length > 0) fetchImages();
}, [tipus1,dataI ]);

/*
useEffect(() => {
  const fetchImages = async () => {
    console.log('fetchimages - ')
    const urls = await Promise.all(
      dataI.map(async (item) => {
        if (!item.RMV || !item.imatge) return null;
        const path = `santviStore/${tipus1}/${item.RMV}-${item.imatge}`;
        const imgRef = refCar(storageCar, path);
        try {
          const list = await listAll(imgRef);
          if (list.items.length > 0) {
            return await getDownloadURL(list.items[0]);
          }
        } catch (err) {
          console.warn('Error carregant imatge:', err);
        }
        return null;
      })
    );
    setImageUrls(urls);
  };

  if (dataI.length > 0) {
    fetchImages();
  }
}, [dataI, tipus1]);

*/
 
  const fetchFirestoreData = async () => {
    try {
      const csvCollection = collection(db, "SantviStore");
      const querySnapshot = await getDocs(csvCollection);

      const fetchedData = [];
      querySnapshot.forEach((doc) => {
        fetchedData.push({ id: doc.id, ...doc.data() });
       // console.error("TROBAT CORRECTAMENT SantviStore:");
      });
      setDataI(fetchedData);
    } catch (error) {
      console.error("Error SantviStore de Firestore:", error);
    } finally {
  }
  };
  /*
  const clickcela = (index) => {    
    setFilaSel(index);
    const selectedItem = data[index];
    localStorage.setItem('M000', selectedItem?.codi || '');      
    localStorage.setItem('M001', selectedItem?.nom || '');
    localStorage.setItem('M002', selectedItem?.RMV || '');
    localStorage.setItem('M003', selectedItem?.grup || '');
    localStorage.setItem('M004', selectedItem?.subg || '');
    localStorage.setItem('M005', selectedItem?.descrip || '');
    localStorage.setItem('M006', selectedItem?.quant || '');  
    localStorage.setItem('M007', selectedItem?.mides || '');
    localStorage.setItem('M008', selectedItem?.HDN || ''); 
    localStorage.setItem('M009', selectedItem?.color || ''); 
    localStorage.setItem('M010', selectedItem?.ubic || ''); 
    localStorage.setItem('M011', selectedItem?.obra || ''); 
    localStorage.setItem('M012', selectedItem?.notes || ''); 
    localStorage.setItem('M013', selectedItem?.data || ''); 
    localStorage.setItem('M014', selectedItem?.usu || ''); 
    localStorage.setItem('M015', selectedItem?.l1 || ''); 
    localStorage.setItem('M016', selectedItem?.l2 || ''); 
    localStorage.setItem('M017', selectedItem?.l3 || ''); 
    localStorage.setItem('M018', selectedItem?.l4 || ''); 
    localStorage.setItem('M019', selectedItem?.final || ''); 
    selecProg();
  };
   
  const selecProg = () => {     
     if (tipus2 == 'U') {navigate('/Utill05');
     }  else {
        if (tipus2 == 'R') {navigate('/Vestuari05');
        }  else {   
          if (tipus2 == 'M') {navigate('/Pantalla05');
          }  else {
            if (tipus2 == 'E') {navigate('/Pantalla05');
            }  else {
              if (tipus2 == 'T') {navigate('/Pantalla05');
              }  else {
                {navigate('/Pantalla05');
                }}}}}};
  };
 */
const opcioD = (event) => {
 
    setXopc(event.target.value); 
    /*   
    setXpassword((prevPassword) => {
      let camp = '1'; 
      if (event.target.value === 'Si') {
        camp = 'X';
      }      
      return prevPassword.substring(0,0) + camp + prevPassword.substring(1);
    });
    */
  };
  
const handleCellClick = (index) => { 
  /* 
      setFilaSel(index);
      const numero = parseInt(data[index]?.id.split('_')[1],10);   
      console.log('id ...... '+ numero) ;
      localStorage.setItem('Proces099', numero);  
      localStorage.setItem('Proces000', data[index]?.codi || '');      
      localStorage.setItem('Proces010', data[index]?.temp || '');
      localStorage.setItem('Proces011', data[index]?.obrac || '');
      localStorage.setItem('Proces012', data[index]?.nom || '');
      localStorage.setItem('Proces013', data[index]?.ubic || '');
      localStorage.setItem('Proces014', data[index]?.notes || '');
      localStorage.setItem('Proces015', data[index]?.nvimeo1 || '');
      localStorage.setItem('Proces016', data[index]?.url1 || '');  
      localStorage.setItem('Proces017', data[index]?.nvimeo2 || '');
      localStorage.setItem('Proces018', data[index]?.url2 || ''); 
      localStorage.setItem('Proces019', data[index]?.nvimeo3 || ''); 
      localStorage.setItem('Proces020', data[index]?.url3 || ''); 
      localStorage.setItem('Proces021', data[index]?.nvimeo4 || ''); 
      localStorage.setItem('Proces022', data[index]?.url4 || ''); 

      localStorage.setItem('Proces114', data[index]?.director || ''); 
      localStorage.setItem('Proces115', data[index]?.dates || ''); 
      localStorage.setItem('Proces116', data[index]?.repres || ''); 
      localStorage.setItem('Proces117', data[index]?.espect || ''); 
      localStorage.setItem('Proces118', data[index]?.presi || ''); 
      localStorage.setItem('Proces119', data[index]?.preu || ''); 
      localStorage.setItem('Proces120', data[index]?.aforo || ''); 

      localStorage.setItem('Proces023', data[index]?.res || ''); 
      localStorage.setItem('Proces024', 'Proces02');
      localStorage.setItem('c00_ident', 'M'); 
      localStorage.setItem('Programa', '/Pantalla03');              
      navigate('/Pantalla03')} 
*/
}

 const Sacabat = () => {   
  navigate('/Generic04')
  
  };
 const Sacabat2 = () => {   
  setParts(1);
  
  };
  function Paraula1(event) {
    setText(event.target.value);  
   }
  function Validar(event) {
    if(text !== '') {
    event.preventDefault(); 
    setParaulax(text);
    setParts(2);
   }
  
  }
  return ( 
    <>
    <JMHeader/>      
    <div>   
     <div className="P04RG">
        <span className="brand-title204RG">                  
                Gestió préstecs : {tipus1} 
        </span>
     </div>
   
     {parts === 1 && (  
      <>
 <div className="contenidor-centralitzat">
 <div className="P03-cap2pr">
  <div className="P03-lin1pr">
    <div className="contenidor-principalKpr">
      <div className="contenidor-flex-radiospr">
        <div className="nom-text-radiospr">Opcions</div>     
        <div className="Icustom-radiospr">
          <label>
            <input
              type="radio"
              value="S"
              checked={xopc === "S"}
              onChange={opcioD}
            />
            sol·licituds
          </label>
            <label>
            <input
              type="radio"
              value="A"
              checked={xopc === "A"}
              onChange={opcioD}
            />
            Préstecs
          </label>
       
          <label>
            <input
              type="radio"
              value="D"
              checked={xopc === "D"}
              onChange={opcioD}
            />
            Demorats
          </label>
             <label>
            <input
              type="radio"
              value="H"
              checked={xopc === "H"}
              onChange={opcioD}
            />
            Històrics
          </label>
        </div>
      </div>
    </div>
   </div>
  </div>
  </div>       
  <Container className="mt-5 px-4">
    <Row className="justify-content-center">
      <Col md={6}>
       <Card>
         <Card.Body>
           <Form>
             <Form.Group controlId="formBasic" className="form-inline">
               <Form.Label className="fw-bold">Selecció</Form.Label>
                 <Form.Control
                     type="text"
                     onChange={Paraula1}
                     value={text}
                     placeholder='Paraula '
                     className="input-bordered"
                   />
                 </Form.Group>       
                 <div className="d-flex justify-content-center">
                   <Button className="mb-2"
                        variant="warning"
                        size='sm' 
                        onClick={Sacabat}>
                          Enrere
                   </Button>
                   &nbsp;&nbsp;  
                   
                   <Button className="mb-2"
                        variant="primary" 
                        size='sm'
                        type='submit'
                        onClick={Validar}>
                          buscar
                   </Button>                                 
                 
                 </div>
                 
               </Form>
             </Card.Body>             
           </Card>
         </Col>
       </Row>    
       </Container> 
     </>    
    )};   
    {parts === 2 && (
   <>
     <div className="center-contentP2">
      <Container className="mt-5">          
       <Row className="justify-content-center">
        <Col md={8}> {/* Fent la taula més ampla */}
         <Card>
           <Card.Header className="text-center fs-5 fw-bold">
          Registres seleccionats   
        </Card.Header>
        <Card.Body>
         <div className="table-responsiveP2">
          <table className="BtablaP2">
             <thead>
                <tr>
                  <th className="BTablaP2-nom">Nom</th>
                  <th className="BTablaP2-data">inici préstec</th>
                  <th className="BTablaP2-data">Data Devol.</th>
                  <th className="BTablaP2-num">num.</th>
                  <th className="BTablaP2-nom">Nom</th>
                  <th className="BTablaP2-nom">Imatge</th>

                </tr>
             </thead>
          <tbody>
            {dataI
              .filter(item => item.nom && 
                xopc === item.situacio &&
                      item.numero?.toString().trim() !== '')
              .map((item, index) => {
                 return (
                  <tr key={index}>
                  <td className="BTablaP2-nom">{item.nom}</td>
                  <td className="BTablaP2-data">{item.inici}</td>
                  <td className="BTablaP2-data">{item.final}</td>
                  <td className="BTablaP2-num">{item.numero}</td>
                  <td className="BTablaP2-nom">{item.descripcio}</td>
                  
                  <td>

                  {item.imageUrl ? (
                    <LazyLoadImage
                      src={item.imageUrl}
                      alt={`Imatge de ${item.descripcio}`}
                       style={{
                        width: '60px',
                        height: 'auto',
                        maxHeight: '60px',
                        borderRadius: '6px',
                        objectFit: 'cover',
                        border: '1px solid #ccc',
                        display: 'block'
                      }}
                    />
                    ) : (
                         <span>No imatge</span>
                 )}


                </td>
               </tr>
              );
             })}      
           </tbody>
          </table>
         </div>
        </Card.Body>
         <div className="d-flex justify-content-center mt-3">
             <Button className="mb-2" 
                     variant="warning"
                     size='sm'
                      onClick={Sacabat2}>                                      
                      Enrere
              </Button>
             
         </div>   
      </Card>
    </Col>
  </Row>
</Container>

    </div>

   </> 
    )}
  
 </div>
 </>
  );
}
export default JMPrestec;
