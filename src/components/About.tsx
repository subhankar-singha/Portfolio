const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
              About <span className="text-gradient">Me</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm a dedicated BCA student at <strong>SMIT</strong> with an insatiable curiosity for technology 
                  and its limitless possibilities. My journey in computer science has led me to explore 
                  various domains of modern technology.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Currently, I'm diving deep into <strong>Backend Development</strong>, mastering the art of 
                  building robust server-side applications.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The field that excites me most is <strong>Generative AI</strong>, where I'm discovering 
                  how artificial intelligence can create, innovate, and transform the way we interact 
                  with technology.
                </p>
              </div>
              
              <div className="card-elegant">
                <h3 className="text-2xl font-semibold mb-6">Quick Facts</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">BCA Student at SMIT</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">Focus: Backend Development</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">Learning: Cloud Computing</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">Exploring: Generative AI</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;