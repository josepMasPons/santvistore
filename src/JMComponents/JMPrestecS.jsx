//  ********** Solicitut prestec *****************
import "./Generic04.css";
import React, { useEffect, useState } from "react";
import { Form, Button, Container, Row,Nav, Navbar, Col, Card} from "react-bootstrap";
import { ref as refCar, listAll, getDownloadURL } from 'firebase/storage'; 
import { collection, query, where, getDocs } from 'firebase/firestore';  
import { storageCar, db } from '../firebaseLoc'; 
import { useNavigate } from "react-router-dom";
import JMHeader from "./JMHeader"; 
import 'react-lazy-load-image-component/src/effects/blur.css';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import Benrera from '../JMGlobal/Benrera';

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

const opcioD = (event) => {
 
    setXopc(event.target.value); 
 
  };
  
 const Sacabat = () => { 
  if(parts === 2) {setParts(1);
  } else  {  
  navigate('/Generic04')
  };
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
  Benrera(Sacabat);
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
                      onClick={Sacabat}>                                      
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
