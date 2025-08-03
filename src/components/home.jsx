import React from "react";
import "./home.css"; // Assuming you have a CSS file for styling
import Homi from "./images/homi.png";
import Arow from "./images/arow.png";
import Ui from "./images/ui.png";
import Html from "./images/html.png";
import Css from "./images/css-3.png";
import Js from "./images/java-script.png";
import ReactImg from "./images/physics.png";
import Phone from "./images/telephone.png";
import Linkedin from "./images/linkedin.png";
import Location from "./images/placeholder.png";
import Movie from "./images/movie.png";
import Pro from "./images/pro i.png";
import Sh from "./images/sh.png";
import Cv from "../assets/files/tseyon-diriba-cv.pdf";

export const Home = () => {
  return (
    <div className="container">
      <nav className="navbar">
        <div className="left">
          <h1>My Portfolio</h1>
        </div>
        <div className="right">
          <ul className="nav-links">
            <li className="nav-link">
              <a href="#Home">Home</a>
            </li>
            <li className="nav-link">
              <a href="#about">About</a>
            </li>
            <li className="nav-link">
              <a href="#skills">Skills</a>
            </li>
            <li className="nav-link">
              <a href="#experience">Experience</a>
            </li>
            <li className="nav-link">
              <a href="#projects">Projects</a>
            </li>
            <li className="nav-link">
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </nav>
      <main>
        <section id="Home">
          <div className="h-left">
            <h1>Hi, I'm Tseyon </h1>
            <p className="do">UI/UX designer and Frontend developer.</p>
            <p className="bio">
              I'm passionate about creating practical and user-friendly digital
              solutions.Always eager to learn and grow, I thrive on solving
              real-world problems through technology.
            </p>
            <button className="d-cv">
              Download CV <img className="arow" src={Arow} />
            </button>
          </div>
          <div className="h-right">
            <img src={Homi} />
          </div>
        </section>
        <section className="about-section" id="about">
          <h2>About Me</h2>
          <div className="about-p">
            <p>
              Hello! I'm <strong>Tseyon Diriba</strong>, a creative and
              detail-oriented UI/UX designer and frontend developer. I
              specialize in building responsive, user-friendly websites that
              combine clean design with functional code.
            </p>
            <p>
              With a strong foundation in HTML, CSS, JavaScript, and React, I
              enjoy turning ideas into interactive web experiences. I'm
              passionate about design systems, smooth user flows, and making the
              web more beautiful and accessible.
            </p>
            <p>
              I'm also a lifelong learner, always exploring new tools and
              technologies to grow my skills and stay updated in the
              ever-evolving tech world. When I’m not designing or coding, I
              enjoy reading, learning, and spending time with creative projects.
            </p>
            <a href={Cv} download={Cv}>
              <button className="d-cv">
                Download CV
                <img className="arow" src={Arow} />
              </button>
            </a>
          </div>
        </section>
        <section id="skills">
          <h2>what can i do</h2>
          <div className="skills-container">
            <div className="skill">
              <img src={Ui} alt="" />
              <p>UI/UX</p>
            </div>
            <div className="skill">
              <img src={Html} alt="" />
              <p>HTML</p>
            </div>
            <div className="skill">
              <img src={Css} alt="" />
              <p>CSS</p>
            </div>
            <div className="skill">
              <img src={Js} alt="" />
              <p>Javascript</p>
            </div>
            <div className="skill">
              <img src={ReactImg} alt="" />
              <p>React</p>
            </div>
          </div>
        </section>
        <section id="experience">
          <h2>Experience</h2>
          <div className="experience">
            <div className="kuraz">
              <div className="kuraz-left">
                <h3>Frontend Developer</h3>
                <p>Kuraz Tech Solutions</p>
                <p>June 1, 2023 - Aug 30, 2023</p>
                <p>
                  Developed and maintained responsive web applications using
                  React and CSS, ensuring optimal performance and user
                  experience.
                </p>
                <p>
                  Collaborated with designers to implement UI/UX best practices,
                  enhancing usability and accessibility.
                </p>
              </div>
            </div>
            <div className="gobeze">
              <div className="gobeze-left">
                <h3>NFT</h3>
                <p>Gobeze Digital Agency</p>
                <p>June 1, 2024 - Aug 30, 2024</p>
                <p>
                  Develop a website for cloth market using React and CSS,
                  integrated with NFT.
                </p>
                <p>
                  Conducted user research and usability testing to inform design
                  decisions and improve overall user satisfaction.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="projects">
          <h2>Projects</h2>
          <div className="p-container">
            <div className="pro-info">
              <div className="p-img">
                <img src={Movie} alt="" />
              </div>
              <div className="p-detail">
                <h2>Movie website</h2>
                <p>
                  It was a simple website for ethiopian to get and see their
                  country movies at one place.{" "}
                </p>
              </div>
            </div>
            <div className="pro-info">
              <div className="p-img">
                <img src={Pro} alt="" />
              </div>
              <div className="p-detail">
                <h2>realestate website</h2>
                <p>
                  A website of realestate to sell and showcase this services and
                  to reserve place.
                </p>
              </div>
            </div>
            <div className="pro-info">
              <div className="p-img">
                <img src={Sh} alt="" />
              </div>
              <div className="p-detail">
                <h2>Second-hand marketplace website</h2>
                <p>
                  It is a simple site that allow one account act as a seller of
                  their items and buyer of others items.{" "}
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="contact">
          <h2>Get in Touch</h2>
          <div className="contact-container">
            <div className="c-left">
              <div className="contact-info">
                <div className="img">
                  <img src={Phone} alt="" />
                </div>
                <div className="detail">
                  <p>Phone</p>
                  <p>+251930619701</p>
                </div>
              </div>
              <div className="contact-info">
                <div className="img">
                  <img src={Linkedin} alt="" />
                </div>
                <div className="detail">
                  <p>Linkedin</p>
                  <p>www.linkedin.com/in/tseyon-diriba-8681a72ba</p>
                </div>
              </div>
              <div className="contact-info">
                <div className="img">
                  <img src={Location} alt="" />
                </div>
                <div className="detail">
                  <p>Location</p>
                  <p>Addis Ababa, Ethiopia</p>
                </div>
              </div>
            </div>
            <div className="c-right">
              <form action="contact">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  required
                />
                <button type="submit">Send Message</button>
              </form>
            </div>
          </div>
        </section>
        <section className="footer">
          <p>&copy; 2025 Tseyon Diriba. All rights reserved.</p>
          <p>Designed and Developed by Tseyon Diriba</p>
        </section>
      </main>
    </div>
  );
};

export default Home;
