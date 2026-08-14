import "./Generic04.css";
import React, { useEffect, useState } from "react";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import { ref as refCar, listAll, getDownloadURL } from 'firebase/storage';
import { collection, getDocs } from 'firebase/firestore';
import { storageCar, db } from '../firebaseLoc';
import { useNavigate } from "react-router-dom";
import JMHeader from "./JMHeader";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { FaLess, FaLessThan, FaSlideshare } from "react-icons/fa6";
import { FaSlidersH } from "react-icons/fa";

function JMPrestec() {
  const [usuari, setUsuari] = useState(localStorage.getItem('PassMail') || '');
  const [nom, setNom] = useState(localStorage.getItem('PassNom') || '');
  const [password, setPassword] = useState(localStorage.getItem('PassWord') || '');
  const navigate = useNavigate();
  const [tipus1, setTipus1] = useState(localStorage.getItem('M_ident'));
  const [parts, setParts] = useState(1);
  const [paraulax, setParaulax] = useState(' ');
  const [dataI, setDataI] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [text, setText] = useState(' ');
   const [xnum, setXnum] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1500);
  const [xopc, setXopc] = useState('A');
  const [demorat, setDemorat] = useState(false);
  const [grup, setGrup] = useState('En préstec');
  
  const currentItems = dataI.slice(0, itemsPerPage);
  const emptyRows = itemsPerPage - currentItems.length;
  const paddedItems = [...currentItems, ...Array(emptyRows).fill({ nom: '.', DNI: ' ', numero: 'empty' })];
  const [isLoading, setIsLoading] = useState(false);
  const removeAccents = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };
useEffect(() => {
  if(xopc === 'A' && demorat === false) {setGrup('En préstec')}
  if(xopc === 'S') {setGrup('Pendents acceptar')}
  if(xopc === 'A' && demorat === true)  {setGrup('Demorats')}
  if(xopc === 'H') {setGrup('ja tancats (Històric)')}
}, [xopc]);

  useEffect(() => {
    fetchFirestoreData();
    const anularReturn = (event) => {
      event.preventDefault();
      if (window.history.state && window.history.state.preventExit) {
        navigate(0);
      }
    };
    window.history.pushState({ preventExit: true }, '');
    window.addEventListener('popstate', anularReturn);
    return () => {
      window.removeEventListener('popstate', anularReturn);
      window.history.replaceState(null, '');
    };
  }, [navigate]);

  useEffect(() => {
  const fetchData = async () => {
    try {
      const presSnapshot = await getDocs(collection(db, 'SantviPres'));
      const presData = presSnapshot.docs.map(doc => {
        const d = doc.data();
        return {
          codi: d.p00_codi || '',
          tipus: d.pB0_tipus || '',
          numero: d.p01_numero || '',
          inici: d.p02_inici || '',
          final: d.p03_final || '', 
          real: d.p04_real || '',
          notes: d.p05_notes || '',
          clase: d.p06_clase || '',
          DNI: d.p07_DNI || '',
          soci: d.pB7_soci || '',
          nom: d.p08_nom || '',
          observ: d.p09_observ || '',
          situacio: d.p10_situacio || '',
          diposit: d.p11_diposit || '',
          reclam: d.p12_reclam || '',
          unitats: d.p20_unitats || '',
          solic: d.p25_solic || '',
          prestec: d.p26_prestec || '',
          historic: d.p27_historic || ''
        };
      });
  
      const avui = new Date();   
   
      
 const presDataFiltrada = demorat === true
  ? presData.filter(item => {
      // Comprovem que la data final existeix i té format correcte
      if (!item.final || !item.final.match(/^\d{2}\/\d{2}\/\d{4}$/)) {
        return false;
      }
      const [dia, mes, any] = item.final.split('/').map(Number);
      const dataFinal = new Date(any, mes - 1, dia);
      const avui = new Date();
      const esDemorat = dataFinal < avui;

      console.log(`${item.codi} final: ${dataFinal.toLocaleDateString()} | avui: ${avui.toLocaleDateString()} | Demorat: ${esDemorat}`);
      
      return esDemorat;
    })
  : presData; // Si `demorat` no és true, tornem totes les dades sense filtrar

      // Enriquim amb la col·lecció SantviStore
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
      const enriched = presDataFiltrada.map(item => {
        const info = storeMap[Number(item.numero)] || {};
        return {
          ...item,
          descripcio: info.descripcio || '',
          imatge: info.imatge || '',
          RMV: info.RMV || ''
        };
      });
      
      // Filtre per paraula clau i usuari
      console.log('pregunta ---- '+ xopc);
      const keyword = removeAccents(paraulax.trim().toLowerCase());
      const tipusUser = localStorage.getItem('M_ident2');
      const filtered = enriched.filter(item =>
        item.tipus.includes(tipusUser) &&
        item.situacio.includes(xopc) &&
        (
          removeAccents((item.numero || '').toString()).includes(keyword) ||
          removeAccents((item.notes || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.nom || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.observ || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.DNI || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.descripcio || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.solic || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.prestec || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.historic || '').toLowerCase()).includes(keyword) ||
          removeAccents((item.soci || '').toLowerCase()).includes(keyword)
        )
      );

      setDataI(filtered);
    } catch (error) {
      console.error("Error carregant dades:", error);
    }
  };

  if (paraulax !== '') fetchData();

}, [paraulax, xopc, demorat]);




 const fetchImages = async () => {
    setIsLoading(true); 
    let xx = xnum + 1;
    setXnum(xx);
    try {
      const enrichedWithUrls = await Promise.all(
        dataI.map(async (item) => {
          //console.log(' ### 20 ### Processant item:', item);
          if (!item.RMV || !item.imatge || item.imageUrl) {
            return item; 
          }
          // console.log('### 40 ### Dades amb URLs:'+ item.RMV + ' - '+  item.imatge +' - '+  item.imageUrl);
          const path = `santviStore/${tipus1}/${item.RMV}-${item.imatge}`;
          const imgRef = refCar(storageCar, path);
          try {
            const list = await listAll(imgRef);
            if (list.items.length > 0) {
              const url = await getDownloadURL(list.items[0]);
              return { ...item, imageUrl: url }; 
            }
          } catch (err) {
            console.warn('Error carregant imatge:', err);
            return { ...item, imageUrl: null };
          }
          return { ...item, imageUrl: null };
        })
      );
      setDataI(enrichedWithUrls);
      // console.log('### 80 ### Dades amb URLs:');
    
    } catch (error) {
      console.error('Error al carregar les imatges:', error);
    } finally {
     // console.log('### 90 ### is loading false:');
      setIsLoading(false); 
    }
  };
useEffect(() => {
   //console.log('### 98 ### xnum : '+ xnum);
   if ( isLoading === true || !dataI || dataI.length === 0) {
     return;
  }
  if(loaded === false) {      
      fetchImages();
  }
    //console.log('### 99 ### xnum : '+ xnum);
  if (xnum > 10000) {
    setLoaded(true); 
  }
   //console.log('### 99 ### useeffect:');
}, [tipus1, dataI, loaded]);

 
  const fetchFirestoreData = async () => {
    try {
      const csvCollection = collection(db, "SantviStore");
      const querySnapshot = await getDocs(csvCollection);

      const fetchedData = [];
      querySnapshot.forEach((doc) => {
        fetchedData.push({ id: doc.id, ...doc.data() });
      });
      setDataI(fetchedData);
    } catch (error) {
      console.error("Error SantviStore de Firestore:", error);
    }
  };

  const clickcela = (index) => {
    const selectedItem = dataI[index];
    console.log('index --- ' + index);
    localStorage.setItem('P000', selectedItem?.codi || '');
    localStorage.setItem('P0B0', selectedItem?.tipus || '');
    localStorage.setItem('P001', selectedItem?.numero || '');
    localStorage.setItem('P002', selectedItem?.inici || '');
    localStorage.setItem('P003', selectedItem?.final || '');
    localStorage.setItem('P004', selectedItem?.real || '');
    localStorage.setItem('P005', selectedItem?.notes || '');
    localStorage.setItem('P006', selectedItem?.clase || '');
    localStorage.setItem('P007', selectedItem?.DNI || '');
    localStorage.setItem('P0B7', selectedItem?.soci || '');
    localStorage.setItem('P008', selectedItem?.nom || '');
    localStorage.setItem('P009', selectedItem?.observ || '');
    localStorage.setItem('P010', selectedItem?.situacio || '');
    localStorage.setItem('P011', selectedItem?.diposit || '');
    localStorage.setItem('P012', selectedItem?.reclam || '');
    localStorage.setItem('P013', selectedItem?.descripcio || '');
    localStorage.setItem('P014', selectedItem?.imatge || '');
    localStorage.setItem('P015', selectedItem?.RMV || '');
    localStorage.setItem('P020', selectedItem?.unitats || '');
    localStorage.setItem('P025', selectedItem?.solic || '');
    localStorage.setItem('P026', selectedItem?.prestec || '');
    localStorage.setItem('P027', selectedItem?.historic || '');
    navigate('/JMPrestecM');
  };

  const opcioD = (event) => {
    setXopc(event.target.value);
    if (event.target.value === 'D') {
      setDemorat(true)
      setXopc('A');
    } else {
      setDemorat(false);
      setXopc(event.target.value);
    }
    
    setXnum(0);
    setIsLoading(false);
  };

  const Sacabat = () => {
    navigate('/Generic04');
  };

  const Sacabat2 = () => {
    setParts(1);
  };

  function Paraula1(event) {
    setText(event.target.value);
  
  }

  function Validar(event) {
    if (text !== '') {
      event.preventDefault();
      setParaulax(text);
      setParts(2);
      setXnum(0);
      setIsLoading(false);
    }
  }

  return (
    <>
      <JMHeader />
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
                            checked={xopc === "A" && demorat === false}
                            onChange={opcioD}
                          />
                          Préstecs
                        </label>

                        <label>
                          <input
                            type="radio"
                            value="D"
                            checked={xopc === "A" && demorat === true}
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
                            placeholder="Paraula"
                            className="input-bordered"
                          />
                        </Form.Group>
                        <div className="d-flex gap-3 justify-content-center">
                          <Button
                            className="mb-2"
                            variant="warning"
                            size='sm'
                            onClick={Sacabat}
                          >
                            Enrere
                          </Button>
                          &nbsp;&nbsp;
                          <Button
                            className="mb-2"
                            variant="primary"
                            size='sm'
                            type="submit"
                            onClick={Validar}
                          >
                            Buscar
                          </Button>
                        </div>
                      </Form>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Container>
          </>
        )}

        {parts === 2 && (
          <>
            <div className="center-contentP2">
              <Container className="mt-5">
                <Row className="justify-content-center">
                  <Col md={8}>
                    <Card>
                      <Card.Header className="text-center fs-5 fw-bold">
                        Registres seleccionats  {grup}
                      </Card.Header>
                       <div className="d-flex justify-content-center mt-3">
                        <Button
                          className="mb-2"
                          variant="warning"
                          size='sm'
                          onClick={Sacabat2}
                        >
                             Enrere
                        </Button>
                      </div>
                      <Card.Body>
                        <div className="table-responsiveP2">
                          <table className="BtablaP2">
                            <thead>
                              <tr>
                                <th className="BTablaP2-num">Codi</th>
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
                                   
                                .map((item, index) => (
                                  <tr
                                    key={index}
                                    onClick={() => clickcela(index)}
                                    style={{ cursor: 'pointer' }}
                                  >
                                    <td className="BTablaP2-num">{item.codi}</td>
                                    <td className="BTablaP2-nom">{item.nom}</td>
                                    <td className="BTablaP2-data">{item.inici}</td>
                                     
                                    <td className="BTablaP2-data">{xopc === 'H' ? item.real : item.final}</td>
                                    <td className="BTablaP2-num">{item.numero}</td>
                                    <td className="BTablaP2-nom">{item.descripcio}</td>
                                    <td>
                                      {item.imageUrl ? (
                                        <LazyLoadImage
                                          src={item.imageUrl}
                                          alt={`Imatge de ${item.descripcio}`}
                                          effect="blur"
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
                                ))}
                            </tbody>
                          </table>
                        </div>
                      </Card.Body>
                      <div className="d-flex justify-content-center mt-3">
                        <Button
                          className="mb-2"
                          variant="warning"
                          size='sm'
                          onClick={Sacabat2}
                        >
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
