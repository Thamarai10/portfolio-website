import { FaGithub, FaLinkedin } from "react-icons/fa";
import resume from "../assets/ThamaraiB.pdf";

function Contact() {

  return (

    <section id="contact" className="contact">


      <h2>
        Contact Me
      </h2>



      <div className="contact-container">


        <div className="contact-card">

          <h3>Email</h3>

          <a href="mailto:thamaraib102@gmail.com">
            thamaraib102@gmail.com
          </a>

        </div>



        <div className="contact-card">

          <h3>Location</h3>

          <p>
            Tamil Nadu, India
          </p>

        </div>



      </div>


     <div className="social-links">

  <a 
    href="https://github.com/Thamarai10"
    target="_blank"
    rel="noreferrer"
    className="social-btn github"
  >
    <FaGithub />
    GitHub
  </a>


  <a 
    href="https://www.linkedin.com/in/thamaraib"
    target="_blank"
    rel="noreferrer"
    className="social-btn linkedin"
  >
    <FaLinkedin />
    LinkedIn
  </a>

</div>


      <a 
        href={resume} 
        download="ThamaraiB.pdf"
        className="resume-btn"
      >
        Download Resume
      </a>


    </section>

  );

}


export default Contact;