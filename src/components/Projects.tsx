import comingSoon from "@/assets/project-comingsoon.png";

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-16 max-w-2xl mx-auto">
              I'm currently working hard on some exciting new projects. Stay tuned!
            </p>
            
            <div className="flex flex-col items-center p-8 bg-card border border-dashed rounded-lg">
              
              <h3 className="text-2xl font-semibold text-card-foreground mb-2">
                Showcase Under Construction
              </h3>
              <p className="text-muted-foreground max-w-md">
                My new projects are on the way. Please check back soon to see what I've been building.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;