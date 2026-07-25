import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaDatabase,
  FaFileExcel
} from "react-icons/fa";

import {
  SiMongodb,
  SiMysql,
  SiPostman
} from "react-icons/si";


function Skills() {


  const skills = [

    {
      name:"HTML5",
      icon:<FaHtml5 />,
      color:"#E34F26"
    },

    {
      name:"CSS3",
      icon:<FaCss3Alt />,
      color:"#1572B6"
    },

    {
      name:"JavaScript",
      icon:<FaJs />,
      color:"#F7DF1E"
    },

    {
      name:"React",
      icon:<FaReact />,
      color:"#61DAFB"
    },

    {
      name:"Node.js",
      icon:<FaNodeJs />,
      color:"#339933"
    },

    {
      name:"MongoDB",
      icon:<SiMongodb />,
      color:"#47A248"
    },

    {
      name:"Java",
      icon:<FaJava />,
      color:"#F89820"
    },


    {
      name:"Python",
      icon:<FaPython />,
      color:"#3776AB"
    },


    {
      name:"MySQL",
      icon:<SiMysql />,
      color:"#4479A1"
    },


    {
      name:"RESTful API",
      icon:<SiPostman />,
      color:"#FF6C37"
    },
       {
      name:"JDBC",
      icon:<SiMysql />,
      color:"#00758F"
    },


   {
 name:"Excel",
 icon:<FaFileExcel />,
 color:"#217346"
},


    {
      name:"Git",
      icon:<FaGitAlt />,
      color:"#F05032"
    },


    {
      name:"GitHub",
      icon:<FaGithub />,
      color:"#FFFFFF"
    }

  ];



  return (

    <section id="skills" className="skills">

      <h2>My Skills</h2>


      <div className="skill-container">

      {
        skills.map((skill,index)=>(

          <div className="skill-card" key={index}>


            <div 
            className="skill-icon"
            style={{color:skill.color}}
            >

              {skill.icon}

            </div>


            <p>{skill.name}</p>


          </div>

        ))
      }


      </div>


    </section>

  );

}


export default Skills;