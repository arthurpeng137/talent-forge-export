import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Redirect } from "wouter";
import { ArrowRight, CheckCircle2, Trophy, Users } from "lucide-react";

export default function Landing() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div className="min-h-screen grid place-items-center">Loading...</div>;
  if (user) return <Redirect to="/" />;

  return (
    <div className="min-h-screen bg-white text-foreground font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 font-display font-bold text-2xl">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-lg shadow-lg shadow-primary/30">
            E
          </div>
          Execute
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:flex text-muted-foreground hover:text-foreground">For Partners</Button>
          <a href="/api/login">
            <Button className="premium-button font-semibold px-6">
              Sign In
            </Button>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-blue-50 to-transparent -z-10" />
        
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Accepting new candidates for Q4 2025
          </div>
          
          <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tight leading-[1.1] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
            Bridge the gap between <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">training and execution.</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Stop waiting passively. Execute connects you with real institutional work 
            during your training, so you graduate with verifiable experience.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <a href="/api/login">
              <Button size="lg" className="premium-button text-lg px-8 py-6 h-auto rounded-xl">
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 h-auto rounded-xl border-2 hover:bg-muted/50">
              View Partner Programs
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-slate-50 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Trophy,
                title: "Real Tasks",
                desc: "Don't just learn theory. Complete actual tasks posted by institutional partners."
              },
              {
                icon: CheckCircle2,
                title: "Verifiable Output",
                desc: "Build a portfolio of approved work that proves your competence to employers."
              },
              {
                icon: Users,
                title: "Institutional Network",
                desc: "Get noticed by top organizations while you're still in training."
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Image Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="rounded-3xl overflow-hidden relative shadow-2xl">
          {/* Work environment - diverse team collaborating */}
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop" 
            alt="Students collaborating on real work" 
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8 md:p-16">
            <div className="max-w-2xl text-white">
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">Experience matters more than credentials.</h2>
              <p className="text-lg text-white/90">
                "Execute gave me the chance to prove myself before the interview. I walked into my first job with a portfolio of real work I'd already delivered."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
