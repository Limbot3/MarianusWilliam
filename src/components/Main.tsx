import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Main.scss';
import profil from '../assets/images/profil.jpeg';

function Main() {

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src={profil} alt="Avatar" />
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/Limbot3" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/marianuswilliambalawawin" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
          <h1>Marianus William Bala Wawin</h1>
          <p>Information System Student at Atmajaya Chatolic University</p>

          <div className="mobile_social_icons">
            <a href="https://github.com/Limbot3" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/marianuswilliambalawawin" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;