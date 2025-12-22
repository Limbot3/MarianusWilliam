import React from "react";
import mock01 from '../assets/images/mock01.png';
import mock02 from '../assets/images/mock02.png';
import mock03 from '../assets/images/mock03.png';
import mock04 from '../assets/images/mock04.png';
import mock05 from '../assets/images/mock05.png';
import mock06 from '../assets/images/mock06.png';
import mock07 from '../assets/images/mock07.png';
import mock08 from '../assets/images/mock08.png';
import mock09 from '../assets/images/mock09.png';
import mock10 from '../assets/images/mock10.png';
import geothermal from '../assets/images/geothermal.png';
import kainea from '../assets/images/kainea.png';
import naturent from '../assets/images/naturent.png';
import harmonia from '../assets/images/harmonia.png';
import Task from '../assets/images/Task.png';
import apd from '../assets/images/apd.png';

import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Personal Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <a href="https://github.com/Limbot3/GeothermalDSS" target="_blank" rel="noreferrer"><img src={geothermal} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Limbot3/GeothermalDSS" target="_blank" rel="noreferrer"><h2>Geothermal DSS</h2></a>
                <p>Built a web-based geothermal feasibility recommendation platform using Python, HTML, and JavaScript to provide data-driven insights for energy potential.</p>
            </div>
            <div className="project">
                <a href="https://github.com/Limbot3/E-Commerece-KAINEA" target="_blank" rel="noreferrer"><img src={kainea} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Limbot3/E-Commerece-KAINEA" target="_blank" rel="noreferrer"><h2>KAINÈA E-Commerce</h2></a>
                <p>Developed KAINÈA, a full-stack e-commerce platform for traditional apparel. Built the responsive frontend with HTML and Tailwind CSS, and a robust backend using Node.js and MongoDB, with API validation via Postman.</p>
            </div>
            <div className="project">
                <a href="https://github.com/Limbot3/Naturent" target="_blank" rel="noreferrer"><img src={naturent} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Limbot3/Naturent" target="_blank" rel="noreferrer"><h2>Naturent</h2></a>
                <p>Designed and built Naturent, a Java-based application for managing equipment inventory and rentals. Featured a full CRUD system (Create, Read, Update, Delete) with a MySQL database managed via XAMPP.</p>
            </div>
            <div className="project">
                <a href="https://github.com/Limbot3/Deteksi_APDK3/tree/main/PPE_detection" target="_blank" rel="noreferrer"><img src={apd} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Limbot3/Deteksi_APDK3/tree/main/PPE_detection" target="_blank" rel="noreferrer"><h2>Yolo APD Detection</h2></a>
                <p>Built a custom YOLO-based detection system for personal protective equipment. Managed the full pipeline from drone data collection and Roboflow annotation to model deployment using Flask, Python, and Spyder.</p>
            </div>
            <div className="project">
                <a href="#" target="_blank" rel="noreferrer"><img src={harmonia} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="#" target="_blank" rel="noreferrer"><h2>Harmonia UI UX Prototype</h2></a>
                <p>Designed a high-fidelity UI/UX prototype for Harmonia, a wellness and mental health mobile application, using Figma. Focused on creating an intuitive user experience for features such as breathing guides, sleep tracking, and activity recording with a modern, nature-inspired aesthetic.</p>
            </div>
            <div className="project">
                <a href="#" target="_blank" rel="noreferrer"><img src={Task} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="#" target="_blank" rel="noreferrer"><h2>EduBoost UI UX Prototype</h2></a>
                <p>Designed a comprehensive UI/UX prototype for EduBoost, an academic management dashboard, using Figma. The design features interactive modules for task submission, progress tracking with visual analytics, an academic calendar, and personal goal-setting tools.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;