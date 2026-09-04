// --- REVISAT VERSIO 6   10/03/2025  ---------------
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router,Route,Routes} from 'react-router-dom';
import './index.css';

import JMLogin from "./JMComponents/JMLogin";

import JMCos from "./JMComponents/JMCos";
import JMCosT from "./JMComponents/JMCosT";
import JMGrups01 from "./JMComponents/JMGrups01";

import JMTermsConditions  from './JMGlobal/JMTermsConditions';
import JMCopyRight        from './JMGlobal/JMCopyRight';
import Backup             from './JMGlobal/Backup';
import Importacio         from './JMGlobal/Importacio';
import Exportacio         from './JMGlobal/Exportacio';
import Coleccions         from './JMGlobal/Coleccions';
import Versio             from './JMGlobal/Versio';


import Generic04 from "./JMComponents/Generic04";
import Pantalla05 from "./JMComponents/Pantalla05";
import Vestuari05 from "./JMComponents/Vestuari05";
import Utill05 from "./JMComponents/Utill05";
import Taller05 from "./JMComponents/Taller05";
import Taller05M from "./JMComponents/Taller05M";
import Taller05A from "./JMComponents/Taller05A";
import Pantalla05M from "./JMComponents/Pantalla05M";
import Vestuari05M from "./JMComponents/Vestuari05M";
import Utill05M from "./JMComponents/Utill05M";
import Pantalla05A from "./JMComponents/Pantalla05A";
import Vestuari05A from "./JMComponents/Vestuari05A";
import Utill05A  from "./JMComponents/Utill05A";
import JMAltaKey from "./JMComponents/JMAltaKey";
import JMAltaKeyL from "./JMComponents/JMAltaKeyL";
import Visites from "./JMComponents/Visites";

import JMContra from "./JMComponents/JMContra";
import JMPrestec from "./JMComponents/JMPrestec";
import JMPrestecA from "./JMComponents/JMPrestecA";
import JMPrestecM from "./JMComponents/JMPrestecM";
import JMPrestecS from "./JMComponents/JMPrestecS";
import JMPrestecC from "./JMComponents/JMPrestecC";
import JMSolicPr from "./JMComponents/JMSolicPr";
import Generic04P from "./JMComponents/Generic04P";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path='/'                  element={<JMLogin/>} />
        <Route path='/JMLogin'           element={<JMLogin/>} />
        <Route path='/JMCos'             element={<JMCos/>} />
        <Route path='/JMCosT'            element={<JMCosT/>} />
        
        <Route path='/Backup' element={<Backup />} />
        <Route path='/Exportacio' element={<Exportacio />} />     
        <Route path='/Importacio' element={<Importacio />} />
        <Route path='/Coleccions' element={<Coleccions />} /> 
        <Route path='/Versio'     element={<Versio />} /> 
        <Route path='/JMTermsConditions' element={<JMTermsConditions />} />                  
        <Route path='/JMCopyRight' element={<JMCopyRight />} />


        <Route path='/Generic04'         element={<Generic04/>} />
        <Route path='/Pantalla05'        element={<Pantalla05/>} />
        <Route path='/Vestuari05'        element={<Vestuari05/>} />        
        <Route path='/Pantalla05M'       element={<Pantalla05M/>} />
        <Route path='/Vestuari05M'       element={<Vestuari05M/>} />        
        <Route path='/Pantalla05A'       element={<Pantalla05A/>} />
        <Route path='/Vestuari05A'       element={<Vestuari05A/>} />
        <Route path='/Utill05'           element={<Utill05/>} />
        <Route path='/Utill05M'          element={<Utill05M/>} />
        <Route path='/Utill05A'          element={<Utill05A/>} />    
        <Route path='/Taller05'           element={<Taller05/>} />
        <Route path='/Taller05M'          element={<Taller05M/>} />
        <Route path='/Taller05A'          element={<Taller05A/>} />     
        <Route path='/JMAltaKey'         element={<JMAltaKey/>} />
        <Route path='/JMAltaKeyL'        element={<JMAltaKeyL/>} />
        <Route path='/Visites'           element={<Visites/>} />
        <Route path='/JMGrups01'         element={<JMGrups01/>} />
        <Route path='/JMContra'          element={<JMContra/>} />
        <Route path='/JMPrestec'         element={<JMPrestec/>} />
        <Route path='/JMPrestecA'        element={<JMPrestecA/>} />
        <Route path='/JMPrestecM'        element={<JMPrestecM/>} />
        <Route path='/JMPrestecS'        element={<JMPrestecS/>} />
        <Route path='/JMPrestecC'        element={<JMPrestecC/>} />
        <Route path='/JMSolicPr'         element={<JMSolicPr/>} />
        <Route path='/Generic04P'         element={<Generic04P/>} />
      </Routes>
    </Router>
  </React.StrictMode>
);

