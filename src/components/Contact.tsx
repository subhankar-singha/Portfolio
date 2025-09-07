import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Github, Linkedin, Send, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xzzayaag";

  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID_HERE")) {
        console.error("Formspree endpoint is not configured.");
        toast({
            title: "Configuration Error",
            description: "Please configure the Formspree endpoint in the code.",
            variant: "destructive",
        });
        return;
    }

    setIsSending(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description: "Thank you for your message. I'll get back to you soon.",
        });
        setFormData({ name: "", email: "", message: "" }); // Reset form
      } else {
        throw new Error("Failed to send message.");
      }
    } catch (error) {
      console.error('Form submission failed:', error);
      toast({
        title: "Uh oh! Something went wrong.",
        description: "There was a problem sending your message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-xl text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
              Let's connect and discuss opportunities, collaborations, or just chat about technology
            </p>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-6">Let's Connect</h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    I'm always excited to discuss new opportunities, collaborate on projects, 
                    or simply connect with fellow tech enthusiasts. Feel free to reach out!
                  </p>
                </div>
                
                <div className="space-y-4">
                  <a 
                    href="mailto:subhankarsingha122@gmail.com" 
                    className="flex items-center gap-4 p-4 rounded-lg border bg-background hover:border-gray-300 transition-colors hover-lift"
                  >
                    <Mail className="text-primary" size={24} />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-muted-foreground">subhankarsingha122@gmail.com</p>
                    </div>
                  </a>
                  
                  <a 
                    href="https://github.com/subhankar-singha" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-lg border bg-background hover:border-gray-300 transition-colors hover-lift"
                  >
                    <Github className="text-primary" size={24} />
                    <div>
                      <p className="font-medium">GitHub</p>
                      <p className="text-muted-foreground">@subhankar-singha</p>
                    </div>
                  </a>
                  
                  <a 
                    href="https://www.linkedin.com/in/heysubhankarsingha/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-lg border bg-background hover:border-gray-300 transition-colors hover-lift"
                  >
                    <Linkedin className="text-primary" size={24} />
                    <div>
                      <p className="font-medium">LinkedIn</p>
                      <p className="text-muted-foreground">Subhankar Singha</p>
                    </div>
                  </a>
                </div>
              </div>
              
              <div className="card-elegant">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full"
                      disabled={isSending}
                    />
                  </div>
                  
                  <div>
                    <Input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full"
                      disabled={isSending}
                    />
                  </div>
                  
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full resize-none"
                      disabled={isSending}
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full flex items-center gap-2 hover-lift"
                    size="lg"
                    disabled={isSending}
                  >
                    {isSending ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Send size={18} />
                    )}
                    {isSending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

