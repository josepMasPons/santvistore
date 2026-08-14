import "./Generic04.css";
import React, { useEffect, useState } from "react";
import { Form, Button, Container, Row,Nav, Navbar, Col, Card} from "react-bootstrap";
import { ref as refCar, listAll, getDownloadURL } from 'firebase/storage'; 
import { collection, getDocs } from 'firebase/firestore'; 
import logoR from '../imatges/imatge00.jpg';
import { storageCar, db } from '../firebaseLoc'; 
import { useNavigate } from "react-router-dom";
import logoSV from "../assets/logoSV.png"; 
import JMHeader from "./JMHeader";
import { BsDatabase, BsDatabaseUp } from "react-icons/bs";
import { MdNoMeals } from "react-icons/md";

function Generic04() {
  const [usuari, setUsuari] =     useState(localStorage.getItem('PassMail') || '');
  const [nom, setNom] =           useState(localStorage.getItem('PassNom')  || '');
  const [password, setPassword] = useState(localStorage.getItem('PassWord') || '');
  const navigate=useNavigate();
  const [tipus1, setTipus1] =     useState(localStorage.getItem('M_ident')  || '');
  const [tipus2, setTipus2] =     useState(localStorage.getItem('M_ident2') || '');
  const [parts, setParts] = useState(1);
  const [paraulax, setParaulax] = useState('');
  const [data, setData] = useState([]);
  const [dataP, setDataP] = useState([]);
  const [filaSel, setFilaSel] = useState(null);
  const [text, setText] = useState('*');
  const [imageUrls, setImageUrls] = useState({}); 
  const [prestec, setPrestec] = useState(localStorage.getItem('Prestec') || '');

  const removeAccents = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };
  useEffect(() => {
    if (tipus2 == 'U') {
        setText(localStorage.getItem('ParaulaGU4') || ''); 
    }  else {
       if (tipus2 == 'R') {
        setText(localStorage.getItem('ParaulaGR4') || ''); 
       }  else {   
         if (tipus2 == 'M') {
          setText(localStorage.getItem('ParaulaGM4') || '');         
         }  else {
           if (tipus2 == 'E') {
            setText(localStorage.getItem('ParaulaGE4') || ''); 
           }  else {
             if (tipus2 == 'T') {
              setText(localStorage.getItem('ParaulaGT4') || ''); 
             }  else {
                setText(localStorage.getItem('ParaulaGV4') || '');              
             };};};};};   
            // console.log('Useeffect de tipus2 -', tipus2);
   }, [tipus2]);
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
        const linksCollection = collection(db, 'SantviStore');
      try {
        const querySnapshot = await getDocs(linksCollection);
        const linksData = querySnapshot.docs.map(doc => ({
          codi: doc.data().c00_codi,
          nom: doc.data().c01_nom,
          RMV: doc.data().c02_RMV,
          grup: doc.data().c03_grup,
          subg: doc.data().c04_subg,
          descrip: doc.data().c05_descrip,
          quant: doc.data().c06_quant,
          mides: doc.data().c07_Mides,
          HDN: doc.data().c08_HDN,
          color: doc.data().c09_color,
          ubic: doc.data().c10_ubic,
          obra: doc.data().c11_obra,
          notes: doc.data().c12_notes,
          data: doc.data().c13_data,
          usu: doc.data().c14_usu,
          l1: doc.data().c15_l1,
          l2: doc.data().c16_l2,
          l3: doc.data().c17_l3,
          l4: doc.data().c18_l4,
          final: doc.data().c19_final,
          ...doc.data()
        }));
        //console.log('Useeffect de fechdate -');
        // Filtre de dades
        const keyword = removeAccents(paraulax.trim().toLowerCase());
        const filteredData = linksData.filter(item =>
          item.RMV.includes(localStorage.getItem('M_ident2') || '') &&
           (removeAccents(item.notes.trim().toLowerCase()).includes(keyword) ||
            removeAccents(item.ubic.trim().toLowerCase()).includes(keyword) ||
            removeAccents(item.obra.trim().toLowerCase()).includes(keyword) ||
            removeAccents(item.color.trim().toLowerCase()).includes(keyword) ||
            removeAccents(item.mides.trim().toLowerCase()).includes(keyword) ||
            removeAccents(item.descrip.trim().toLowerCase()).includes(keyword) ||
            removeAccents(item.nom.trim().toLowerCase()).includes(keyword) ||
            removeAccents(item.grup.trim().toLowerCase()).includes(keyword) ||
            removeAccents(item.subg.trim().toLowerCase()).includes(keyword) ||           
            removeAccents(item.l1.trim().toLowerCase()).includes(keyword) ||
            removeAccents(item.l2.trim().toLowerCase()).includes(keyword) ||
            removeAccents(item.l3.trim().toLowerCase()).includes(keyword) ||
            removeAccents(item.l4.trim().toLowerCase()).includes(keyword) ||
            keyword === '')
        );

        setData(filteredData);
      } catch (error) {
        console.error('Error llegint documents: ', error);
      }
    };
    //console.log('Useeffect de paraulax -', paraulax);
    if (paraulax !== '') {
      fetchData();
    }
    
  }, [paraulax]);
     

  useEffect(() => {
    const fetchImage = async (index) => {
      const selectedItem = data[index];
      const grupPath = `santviStore/${tipus1}/${selectedItem.RMV}-${selectedItem.nom}`;
      const storageRef = refCar(storageCar, grupPath);  
      try {
        const resultat = await listAll(storageRef);
  
        if (resultat.items.length > 0) {
          // Si troba imatges, carregar-ne la primera
          const url = await getDownloadURL(resultat.items[0]);
          setImageUrls(prevUrls => ({
            ...prevUrls,
            [index]: url // Assignar URL de la imatge trobada
          }));
        } else {
          // Si no hi ha imatges, no posar-ne cap (deixar el valor undefined)
          setImageUrls(prevUrls => ({
            ...prevUrls,
            [index]: null // O deixa-ho com `null` explícitament
          }));
        }
      } catch (error) {
        console.error('Error al obtenir la imatge:', error);
        setImageUrls(prevUrls => ({
          ...prevUrls,
          [index]: null // O deixar-ho en null explícitament si hi ha error
        }));
      }
    };
  
    if (data.length > 0 && paraulax !== '') {
      data.forEach((_, index) => {
        console.log('Useeffect de data -', data.length , ' - ', paraulax);
        fetchImage(index); // Crida per a cada fila
      });
    }
   // console.log('Useeffect de data -', data.length , ' - ', paraulax);
  }, [data]); 

  const fetchFirestoreData = async () => {
    try {
      const csvCollection = collection(db, "SantviStore");
      const querySnapshot = await getDocs(csvCollection);

      const fetchedData = [];
      querySnapshot.forEach((doc) => {
        fetchedData.push({ id: doc.id, ...doc.data() });
       // console.error("TROBAT CORRECTAMENT SantviStore:");
      });
      setData(fetchedData);
    } catch (error) {
      console.error("Error SantviStore de Firestore:", error);
    } finally {
  }
  };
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
              if (tipus2 == 'T') {navigate('/Taller05');
              }  else {
                {navigate('/Pantalla05');
                }}}}}};
  };
  const selecProgA = () => {     
    if (tipus2 == 'U') {navigate('/Utill05A');
    }  else {
       if (tipus2 == 'R') {navigate('/Vestuari05A');
       }  else {   
         if (tipus2 == 'M') {navigate('/Pantalla05A');
         }  else {
           if (tipus2 == 'E') {navigate('/Pantalla05A');
           }  else {
             if (tipus2 == 'T') {navigate('/Taller05A');             
             }  else {
               {navigate('/Pantalla05A');
               }};};};};};
 };
  const selecProgP = () => {     
    navigate('/JMPrestec');
    
 };
 const Prestecs = () => {   
     navigate('/JMPrestecC');
  };
 const Sacabat = () => { 
  if (parts != 1) {
               setParts(1)
  } else {
    if (prestec === 'S') {
               navigate('/JMSolicPr')
    } else {
               navigate('/JMCos')
      } 
    }
  };
  function Paraula1(event) {
    setText(event.target.value);
    if (tipus2 == 'U') {
      localStorage.setItem('ParaulaGU4', event.target.value); 
    }  else {
       if (tipus2 == 'R') {
        localStorage.setItem('ParaulaGR4', event.target.value); 
       }  else {   
         if (tipus2 == 'M') {
          localStorage.setItem('ParaulaGM4', event.target.value);         
         }  else {
           if (tipus2 == 'E') {
            localStorage.setItem('ParaulaGE4', event.target.value); 
           }  else {
             if (tipus2 == 'T') {
              localStorage.setItem('ParaulaGT4', event.target.value); 
             }  else {
                localStorage.setItem('ParaulaGV4', event.target.value);              
             };};};};};   
   }
  function Validar(event) {
    if (text === '*') {
      event.preventDefault(); 
      setParaulax('a');
      setParts(2);
    }
    if ((text && text.trim() !== '') && (text !== '*')) {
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
              Consulta/Sol.licitud : {tipus1} 
        </span>
     </div>
     <br></br>
     <div className="d-flex gap-3 justify-content-center">
                   <Button className="mb-2"
                        variant="warning" 
                        size='sm'
                        onClick={Sacabat}>
                          Enrere
                   </Button>
                     <Button className="mb-2"
                        variant="primary" 
                        size= 'sm'
                        onClick={Prestecs}>
                          Préstecs a {nom}
                   </Button>
      </div>
     {parts === 1 && (    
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
                     placeholder='Paraula ( * => tots)'
                     
                     className="input-bordered"
                   />
                 </Form.Group>   
                 <br></br>    
                 <div className="d-flex justify-content-center">
                   <Button className="mb-2"
                        variant="warning" 
                        size= 'sm'
                        onClick={Sacabat}>
                          Enrere
                   </Button>
                   &nbsp;&nbsp;  
                  
                   <Button className="mb-2"
                        variant="primary" 
                        size='sm'
                        type='submit'
                        onClick={Validar}
                        disabled={text.trim() === ''}>
                          buscar
                   </Button>        
                   &nbsp;&nbsp; 
                   {password.charAt(12) == 'X' && (
                    <>
                   <Button className="mb-2"
                        variant="primary" 
                        size='sm'
                        onClick={selecProgA}>
                         Alta 
                   </Button>
                    &nbsp;&nbsp;             
                      <Button className="mb-2"
                        variant="primary" 
                        onClick={selecProgP}>
                         Préstecs
                   </Button>          
                    </>
                   )}                  
                 </div>                 
               </Form>
             </Card.Body>             
           </Card>
         </Col>
       </Row>    
       </Container>     
    )};   
    {parts === 2 && (
    <Navbar className="SVNavbar04RR shadow mb-2" 
        variant="light">
    <Container className="mt-5 px-4">
    <Row className="justify-content-center">
    <div className="grid-container04RR">
  {data.map((item, index) => (
    <div
      key={item.cfirebase}
      style={{
        backgroundColor: filaSel === index ? 'yellow' : 'transparent',
        cursor: 'pointer',
        position: 'relative' // necessari per al posicionament absolut del text
      }}
      onClick={() => clickcela(index)}
    >
      <div style={{ position: 'relative' }}>
        <img
          src={imageUrls[index] || logoR}
          alt="Logo"
          className="card-img-top"
        />
        {item.l4 === 'A' && (
          <div
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              backgroundColor: 'rgba(138, 73, 73, 0.6)',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '0.9em'
            }}
          >
            En préstec
          </div>
        )}
               {item.l4 === 'S' && (
          <div
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              backgroundColor: 'rgba(103, 103, 172, 0.6)',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '0.9em'
            }}
          >
            Sol.licitud Préstec
          </div>
        )}
               {item.l4 === 'D' && (
          <div
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              backgroundColor: 'rgba(241, 78, 14, 0.6)',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '0.9em'
            }}
          >
            Retorn Demorat
          </div>
        )}
       
      </div>
      <p className="text-center">{item.codi}-{item.descrip}</p>
    </div>
  ))}
</div>

      </Row>
     </Container>
     </Navbar> 
 
    )}
  
 </div>
 </>
  );
}
export default Generic04;
