import React from "react";
import "./Contact.css";
import { Button, Typography } from "@material-ui/core";
import EmailIcon from "@material-ui/icons/Email";
import LinkedInIcon from "@material-ui/icons/LinkedIn";
import InstagramIcon from "@material-ui/icons/Instagram";
import LanguageIcon from "@material-ui/icons/Language";

const Contact = () => {
  return (
    <div className="contactContainer">

      <div className="contactCard">

        <Typography variant="h4">
          Contact Me
        </Typography>

        <Typography className="contactText">
          Feel free to reach out for collaborations, projects,
          or any professional opportunities.
        </Typography>

        <a
          className="mailBtn"
          href="mailto:aadigandharv22@gmail.com"
        >
          <Button variant="contained" color="primary">
            <EmailIcon /> &nbsp; aadigandharv22@gmail.com
          </Button>
        </a>

        <div className="socialLinks">

          <a
            href="https://www.linkedin.com/in/aditya-gandharv/"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedInIcon />
          </a>

          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
          >
            <InstagramIcon />
          </a>

          <a 
          href="https://aditya-gandharv.vercel.app/"
          target="_blank"
          rel="noreferrer">
            <LanguageIcon/>
          </a>

        </div>

      </div>

    </div>
  );
};

export default Contact;