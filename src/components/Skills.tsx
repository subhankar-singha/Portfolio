import { Server, Cloud, Brain, Code } from "lucide-react";

const Skills = () => {
  const skills = [
    {
      icon: Code,
      title: "Programming Basics",
      description: "Solid foundation in programming concepts, data structures, and algorithms",
      technologies: ["Python", "Java", "JavaScript", "C++"]
    },
    {
      icon: Server,
      title: "Backend Development",
      description: "Building robust server-side applications and APIs",
      technologies: ["Node.js", "Express", "MongoDB", "RESTful APIs"]
    },
    {
      icon: Cloud,
      title: "Cloud Computing",
      description: "Learning cloud architecture and deployment strategies",
      technologies: ["AWS", "Docker", "Cloud Services", "DevOps"]
    },
    {
      icon: Brain,
      title: "Generative AI",
      description: "Exploring artificial intelligence and machine learning applications",
      technologies: ["AI Models", "Data Science"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
              My <span className="text-gradient">Skills</span>
            </h2>
            <p className="text-xl text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
              Constantly learning and growing in these key areas of technology
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="card-elegant hover-lift group">
                  <div className="mb-6">
                    <skill.icon 
                      size={40} 
                      className="text-primary group-hover:scale-110 transition-transform duration-300" 
                    />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3">{skill.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {skill.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;