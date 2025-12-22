import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Experience</h1>
        <VerticalTimeline>
        <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2021"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Disaster Relief Volunteer</h3>
            <h4 className="vertical-timeline-element-subtitle">PLAN International | Lembata, East Nusa Tenggara</h4>
            <p>
            Logistics & Distribution, Disaster Relief Operations
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="2021 - 2022"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Head of Animation</h3>
            <h4 className="vertical-timeline-element-subtitle">Sklosatikat Sang Tunas CICM | Makassar, Indonesia</h4>
            <p>
            Visual Design, Copywriting, Marketing Strategy Alignment, Social Media Content Creation, Cross-functional Collaboration, rand Consistency Management
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2022 - 2023"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Designer & Copywriter</h3>
            <h4 className="vertical-timeline-element-subtitle">Sklosatikat Sang Tunas CICM | Jakarta, Indonesia</h4>
            <p>
            Creative Design, Copywriting, Community Leadership & Coordination, Team Building & People Development, Event Management
            </p>
          </VerticalTimelineElement>
         
          
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;