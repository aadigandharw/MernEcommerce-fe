import React from "react";
import "./aboutSection.css";
import { Button, Typography, Avatar } from "@material-ui/core";
import InstagramIcon from "@material-ui/icons/Instagram";
import LinkedInIcon from "@material-ui/icons/LinkedIn";
import LanguageIcon from "@material-ui/icons/Language";
import profile from "./Profile.jpg";

const About = () => {

  const visitInstagram = () => {
    window.location = "https://thehominex.com/";
  };

  const visitLinkedIn = () => {
    window.location = "https://www.linkedin.com/in/aditya-gandharv/";
  };

  const visitWebsite = () => {
    window.location = "https://thehominex.com/";
  };

  return (
    <div className="aboutSection">
      <div className="aboutSectionGradient"></div>

      <div className="aboutSectionContainer">
        <Typography component="h1">About the Developer</Typography>

        <div>
          <div className="aboutProfile">

            <Avatar
              style={{ width: "10vmax", height: "10vmax", margin: "2vmax 0" }}
              // src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
              src={profile}
              alt="Aditya Gandharv"
            />

            <Typography className="founderName">
              Aditya Gandharv
            </Typography>

            <Typography className="founderRole">
              Full Stack Developer
            </Typography>

            <Button
              onClick={visitInstagram}
              // color="primary"
              variant="contained"
              style={{color:"white"}}
            >
              Visit Hominex
            </Button>

            <span>
              Hi, I'm <b>Aditya Gandharv</b>, a passionate Full Stack Developer
              focused on building modern web applications using
              <b> React, Node.js, Express, Django and PostgreSQL.</b>
              <br /><br />
              I am also the creator of <b>Hominex</b>, an AI-based platform
              designed to generate smart home layouts and help people
              easily plan their homes.
              <br /><br />
              I love building production-ready applications and continuously
              learning new technologies to solve real world problems.
            </span>

          </div>

          <div className="aboutSectionContainer2">

            <Typography component="h2">Connect With Me</Typography>

            <a
              href="https://www.linkedin.com/in/aditya-gandharv/"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInIcon className="linkedinSvgIcon" />
            </a>

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              <InstagramIcon className="instagramSvgIcon" />
            </a>

            <a
              href="https://aditya-gandharv.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              <LanguageIcon className="websiteSvgIcon" />
            </a>

          </div>
        </div>
      </div>
    </div>
  );
};

export default About;