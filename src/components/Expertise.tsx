import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faJava, faPython } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "React",
    "Java",
    "Node.js",
    "Flask",
    "JavaScript",
    "CSS3",
    "Tailwind CSS",
    "MongoDB",
    "Python",
    "SQL",
    "HTML",
    "Postman"
];

const labelsSecond = [    
    "Python",
    "YOLO",
    "scikit-learn",
    "Roboflow",
    "Google Colab",
    "Spyder",
    "Flask",
    "Pandas",
];

const labelsThird = [    
    "Figma",
    "Java",
    "NetBeans",
    "MySQL",
    "XAMPP",
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Full Stack Web Development</h3>
                    <p>I have experience building end-to-end web applications ranging from modern E-commerce platforms to analytical Decision Support Systems (DSS). I focus on creating a seamless bridge between responsive user interfaces and efficient backend architectures.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>AI & Data Science</h3>
                    <p>I specialize in computer vision and data-driven analysis. I have managed the full machine learning pipeline—from capturing custom drone datasets and preprocessing data with scikit-learn to training YOLO models and deploying them via web interfaces..</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faJava} size="3x"/>
                    <h3>UI/UX & Software Engineering</h3>
                    <p>Beyond web and AI, I am skilled in designing high-fidelity, interactive user experiences and developing robust desktop applications. I prioritize clean aesthetics in Figma and logical operational efficiency in Java-based management systems.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;