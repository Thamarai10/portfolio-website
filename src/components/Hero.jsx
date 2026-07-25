import profile from "../assets/profile.jpeg";
import resume from "../assets/ThamaraiB.pdf";


function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-content">

        <h1>
          Hi, I'm <span>Thamarai B</span>
        </h1>

        <h2>
          Computer Science Engineering Student
        </h2>

        <p>
          Passionate about software development and full-stack web technologies. I build 
          responsive, user-friendly applications and enjoy solving real-world problems through 
          clean and efficient code.

        </p>


        <div className="hero-buttons">

          <a 
  href={resume} 
  download="ThamaraiB.pdf"
  className="resume-btn"
>
  Download Resume
</a>

          <button 
 onClick={() => {
   document.getElementById("contact").scrollIntoView({
     behavior:"smooth"
   });
 }}
>
 Contact Me
</button>

        </div>

      </div>


      <div className="hero-image">

       <div className="hero-image">

<img 
src={profile}
alt="Thamarai Profile"
/>

</div>

      </div>


    </section>
  );
}

export default Hero;