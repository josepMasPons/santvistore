import "./Generic04.css";
import React, { useEffect, useState } from "react";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import { ref as refCar, listAll, getDownloadURL } from 'firebase/storage';
import { collection, getDocs } from 'firebase/firestore';
import { storageCar, db } from '../firebaseLoc';
import { useNavigate } from "react-router-dom";
import JMHeader from "./JMHeader";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { TiPen } from "react-icons/ti";

function JMPrestecC() {
  const [usuari, setUsuari] = useState(localStorage.getItem('PassMailP') || '');
  const [nom, setNom] = useState(localStorage.getItem('PassNom') || '');
  const navigate = useNavigate();
  const [tipus1, setTipus1] = useState(localStorage.getItem('M_ident'));
  const [dataI, setDataI] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [text, setText] = useState(' ');
  const [xnum, setXnum] = useState(0);
  const [xopc, setXopc] = useState('A');
  const [demorat, setDemorat] = useState(false);
  const [grup, setGrup] = useState('En préstec');
  
  const [isLoading, setIsLoading] = useState(false);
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
  : presData; 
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
      
      const tipusUser = localStorage.getItem('M_ident2');
      const filtered = enriched.filter(item =>
        item.tipus.includes(tipusUser)  
      
      );
      setDataI(enriched);
     // setDataI(filtered);
    } catch (error) {
      console.error("Error carregant dades:", error);
    }
  };

  fetchData();

}, [xopc, demorat]);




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
          let Xtipus = '';
          if (item.tipus === 'R'){Xtipus='Vestuari'}
          if (item.tipus === 'M'){Xtipus='Mobiliari'}
          if (item.tipus === 'T'){Xtipus='Taller teatre'}
          if (item.tipus === 'U'){Xtipus='Utillatge'}
          if (item.tipus === 'Z'){Xtipus='Tecnics'}
         
          const path = `santviStore/${Xtipus}/${item.RMV}-${item.imatge}`;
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
  
  const clickcela = (item) => {
   //const selectedItem = dataI[index];
    //console.log('item --- ' + item);
    localStorage.setItem('P000', item?.codi || '');
    localStorage.setItem('P0B0', item?.tipus || '');
    localStorage.setItem('P001', item?.numero || '');
    localStorage.setItem('P002', item?.inici || '');
    localStorage.setItem('P003', item?.final || '');
    localStorage.setItem('P004', item?.real || '');
    localStorage.setItem('P005', item?.notes || '');
    localStorage.setItem('P006', item?.clase || '');
    localStorage.setItem('P007', item?.DNI || '');
    localStorage.setItem('P0B7', item?.soci || '');
    localStorage.setItem('P008', item?.nom || '');
    localStorage.setItem('P009', item?.observ || '');
    localStorage.setItem('P010', item?.situacio || '');
    localStorage.setItem('P011', item?.diposit || '');
    localStorage.setItem('P012', item?.reclam || '');
    localStorage.setItem('P013', item?.descripcio || '');
    localStorage.setItem('P014', item?.imatge || '');
    localStorage.setItem('P015', item?.RMV || '');
    localStorage.setItem('P020', item?.unitats || '');
    localStorage.setItem('P025', item?.solic || '');
    localStorage.setItem('P026', item?.prestec || '');
    localStorage.setItem('P027', item?.historic || '');
    navigate('/JMPrestecM');
  };

  const Sacabat = () => {
    navigate('/Generic04P');
  };
  
  return (
    <>
      <JMHeader />
      <div>
        <div className="P04RG">
          <span className="brand-title204RG">
            Consulta de préstecs a {nom} 
          </span>
        </div>
 
            <div className="center-contentP2">
              <Container className="mt-5">
                <Row className="justify-content-center">
                  <Col md={8}>
                    <Card>
                      
                       <div className="d-flex justify-content-center mt-3">
                        <Button
                          className="mb-2"
                          variant="warning"
                          size='sm'
                          onClick={Sacabat}
                        >
                            Enrere
                        </Button>
                      </div>
                      <Card.Body>
                        <div className="table-responsiveP2">
                          <table className="BtablaP2">
                            <thead>
                              <tr>
                                <th className="BTablaP2-cod">Codi</th>
                                <th className="BTablaP2-tip">Secció</th>
                                <th className="BTablaP2-sit">situació</th>
                                <th className="BTablaP2-data">inici préstec</th>
                                <th className="BTablaP2-data">Data Devol.</th>                              
                                <th className="BTablaP2-nom">Nom</th>
                                <th className="BTablaP2-nom">Imatge</th>
                              </tr>
                            </thead>
                          
                            <tbody>
                              {dataI
                                .filter(item => item.nom &&
                                  usuari === item.clase  &&
                                  item.numero?.toString().trim() !== '')
                                   
                                .map((item) => (
                                  <tr
                                    key={item.numero}
                                    onClick={() => clickcela(item)}
                                    style={{ cursor: 'pointer' }}
                                  >
                                    <td className="BTablaP2-cod">{item.codi}</td>
                                    <td className='BTablaP2-tip'>                                   
                                    { item.tipus === 'R' ? 'Vestuari' 
                                    : item.tipus === 'T' ? 'Taller' 
                                    : item.tipus === 'U' ? 'Utillatge'
                                    : item.tipus === 'Z' ? 'Tècnics'
                                    : item.tipus === 'M' ? 'Mobiliari'
                                    : item.tipus}
                                    </td>
                                    <td className={`BTablaP2-sit situacio-${item.situacio}`}>                                   
                                    { item.situacio === 'H' ? 'Històric' 
                                    : item.situacio === 'A' ? 'Actiu' 
                                    : item.situacio === 'S' ? 'Sol-licitud'
                                    : item.situacio}
                                    </td>
                                    
                                    <td className="BTablaP2-data">{item.inici}</td>
                                    <td className="BTablaP2-data">
                                       {item.situacio === 'H' ? item.real : item.final}</td>
                                 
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
                                        <span>Sense imatge</span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                                 {dataI.filter(item => item.nom
                                    && item.numero?.toString().trim() !== '').length === 0 && (
                                 <tr>
                                    <td colSpan="7" 
                                        style={{ textAlign: 'center', 
                                        padding: '1rem', 
                                        fontWeight: 'bold',
                                        color: '#d9534f', 
                                        fontStyle: 'italic' }}>
                                          Sense cap préstec
                                    </td>
                                 </tr>
                                    )}
                            </tbody>
                          </table>
                        </div>
                      </Card.Body>
                      <div className="d-flex justify-content-center mt-3">
                        <Button
                          className="mb-2"
                          variant="warning"
                          size='sm'
                          onClick={Sacabat}
                        >
                           Enrere
                        </Button>
                      </div>
                    </Card>
                  </Col>
                </Row>
              </Container>
            </div>
  
      </div>
    </>
  );
}

export default JMPrestecC;
