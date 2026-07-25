import finance from "../assets/projects/finance.png";
import student from "../assets/projects/student.jpeg";
import contact from "../assets/projects/contact.jpeg";
import qrcode from "../assets/projects/qrcode.jpeg";


function Projects() {


  const projects = [

    {
      title:"Smart Finance Tracker",
      image:finance,
      tech:"React | Node.js | Express | MongoDB",
      description:
      "A smart expense management application to track income and expenses.",
      github:"https://github.com/Thamarai10/smart-finance-tracker.git"
    },


    {
      title:"Student Management System",
      image:student,
      tech:"Java | JDBC | MySQL",
      description:
      "Application to manage student records using database connectivity.",
      github:"https://github.com/Thamarai10/student_CRUD.git"
    },


    {
      title:"Contact Book Application",
      image:contact,
      tech:"React | Node.js | MongoDB",
      description:
      "A full stack contact management application.",
      github:"https://github.com/Thamarai10/contack-book-application.git"
    },


    {
      title:"QR Code Generator",
      image:qrcode,
      tech:"HTML | CSS | JavaScript",
      description:
      "A simple application to generate QR codes instantly.",
      github:"https://github.com/Thamarai10/QR_Code_Generator.git"
    }

  ];



  return (

    <section id="projects" className="projects">


      <h2>My Projects</h2>


      <div className="project-container">


        {
          projects.map((project,index)=>(


            <div className="project-card" key={index}>


              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />


              <h3>
                {project.title}
              </h3>


              <h4>
                {project.tech}
              </h4>


              <p>
                {project.description}
              </p>


              <a 
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              >

                <button>
                  GitHub
                </button>

              </a>


            </div>


          ))
        }


      </div>


    </section>

  );

}


export default Projects;