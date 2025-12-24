import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Redirect } from "wouter";
import { ArrowRight, CheckCircle2, Trophy, Users } from "lucide-react";
import { useEffect, useState } from "react";

export default function Landing() {
  const { user, isLoading } = useAuth();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const progress = scrollHeight > 0 ? scrolled / scrollHeight : 0;
      setScrollProgress(Math.min(progress, 1));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isLoading) return <div className="min-h-screen grid place-items-center">Loading...</div>;
  if (user) return <Redirect to="/" />;

  return (
    <div className="relative min-h-[400vh] text-white font-sans selection:bg-primary/20 overflow-hidden">
      {/* Animated progression background */}
      <div className="fixed inset-0 -z-20 overflow-hidden">
        {/* Background gradient that transitions with scroll - dark extravagant theme */}
        <div 
          className="absolute inset-0 transition-all duration-300"
          style={{
            background: `linear-gradient(135deg, 
              hsl(${220 + scrollProgress * 40}, 80%, ${25 - scrollProgress * 10}%) 0%,
              hsl(${240 + scrollProgress * 30}, 70%, ${20 - scrollProgress * 8}%) 50%,
              hsl(${260 + scrollProgress * 20}, 60%, ${15 - scrollProgress * 5}%) 100%)`
          }}
        />
        
        {/* Dynamic blooming rose animation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 1000 1000" className="w-full h-full">
            {/* STEM - grows from scroll 0 */}
            <path
              d={`M 500 ${Math.max(600, 500 - scrollProgress * 150)} Q 495 ${Math.max(750, 500 - scrollProgress * 150) + 100} 500 950`}
              stroke="white"
              strokeWidth={Math.max(2, 3 + scrollProgress * 2)}
              fill="none"
              opacity={Math.min(0.5, scrollProgress * 2)}
            />
            
            {/* LEAVES - appear after stem grows (0.15+) */}
            {scrollProgress > 0.15 && (
              <>
                <path
                  d={`M 450 ${700 + (scrollProgress - 0.15) / 0.85 * 50} Q ${420 - (scrollProgress - 0.15) / 0.85 * 60} ${680 + (scrollProgress - 0.15) / 0.85 * 40} ${430 - (scrollProgress - 0.15) / 0.85 * 40} ${750 + (scrollProgress - 0.15) / 0.85 * 50}`}
                  stroke="white"
                  strokeWidth={1.5 + (scrollProgress - 0.15) / 0.85}
                  fill="none"
                  opacity={Math.min(0.35, (scrollProgress - 0.15) / 0.85 * 0.7)}
                  strokeLinecap="round"
                />
                <path
                  d={`M 550 ${700 + (scrollProgress - 0.15) / 0.85 * 50} Q ${580 + (scrollProgress - 0.15) / 0.85 * 60} ${680 + (scrollProgress - 0.15) / 0.85 * 40} ${570 + (scrollProgress - 0.15) / 0.85 * 40} ${750 + (scrollProgress - 0.15) / 0.85 * 50}`}
                  stroke="white"
                  strokeWidth={1.5 + (scrollProgress - 0.15) / 0.85}
                  fill="none"
                  opacity={Math.min(0.35, (scrollProgress - 0.15) / 0.85 * 0.7)}
                  strokeLinecap="round"
                />
              </>
            )}
            
            {/* TIGHT BUD - starts very closed (0-0.2) */}
            {scrollProgress < 0.2 && (
              <>
                {[0, 1, 2].map((i) => (
                  <path
                    key={`bud-sepal-${i}`}
                    d={`M 500 ${450 - scrollProgress / 0.2 * 20} Q ${480 + Math.cos((i * 120 * Math.PI) / 180) * (1 - scrollProgress / 0.2) * 30} ${470} ${500 + Math.cos((i * 120 * Math.PI) / 180) * (1 - scrollProgress / 0.2) * 40} ${530}`}
                    fill="white"
                    opacity={0.6 + scrollProgress / 0.2 * 0.2}
                  />
                ))}
              </>
            )}
            
            {/* CLOSED BUD - before unfurling (0.15-0.3) */}
            {scrollProgress >= 0.2 && scrollProgress < 0.3 && (
              <>
                {[0, 1, 2, 3].map((i) => {
                  const budProgress = (scrollProgress - 0.2) / 0.1;
                  const angle = (i * 90 * Math.PI) / 180;
                  return (
                    <path
                      key={`closed-petal-${i}`}
                      d={`M 500 ${450 - 20 - budProgress * 10} Q ${500 + Math.cos(angle) * (30 + budProgress * 10)} ${480 + Math.sin(angle) * (20 + budProgress * 5)} ${500 + Math.cos(angle) * (40 + budProgress * 15)} ${510 + Math.sin(angle) * 30}`}
                      fill="white"
                      opacity={0.7 - budProgress * 0.2}
                    />
                  );
                })}
              </>
            )}
            
            {/* INNER LAYER PETALS - start unfurling (0.25-0.5) */}
            {scrollProgress > 0.25 && (
              <>
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const petalProgress = Math.max(0, Math.min(1, (scrollProgress - 0.25) / 0.25));
                  const angle = ((i * 60 + petalProgress * 10) * Math.PI) / 180;
                  const distance = 20 + petalProgress * 40;
                  const controlDistance = 40 + petalProgress * 60;
                  
                  return (
                    <path
                      key={`inner-petal-${i}`}
                      d={`M 500 ${450 - 30} Q ${500 + Math.cos(angle) * controlDistance} ${480 + Math.sin(angle) * controlDistance} ${500 + Math.cos(angle) * distance} ${520 + Math.sin(angle) * distance}`}
                      fill="white"
                      opacity={0.3 + petalProgress * 0.25}
                    />
                  );
                })}
              </>
            )}
            
            {/* MIDDLE LAYER PETALS - unfold more (0.45-0.75) */}
            {scrollProgress > 0.45 && (
              <>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                  const petalProgress = Math.max(0, Math.min(1, (scrollProgress - 0.45) / 0.3));
                  const angle = ((i * 45 + petalProgress * 15) * Math.PI) / 180;
                  const distance = 50 + petalProgress * 50;
                  const controlDistance = 80 + petalProgress * 70;
                  
                  return (
                    <path
                      key={`middle-petal-${i}`}
                      d={`M 500 ${420} Q ${500 + Math.cos(angle) * controlDistance} ${460 + Math.sin(angle) * controlDistance} ${500 + Math.cos(angle) * distance} ${500 + Math.sin(angle) * distance}`}
                      fill="white"
                      opacity={0.2 + petalProgress * 0.25}
                    />
                  );
                })}
              </>
            )}
            
            {/* OUTER LAYER PETALS - bloom fully (0.65-1.0) */}
            {scrollProgress > 0.65 && (
              <>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
                  const petalProgress = Math.max(0, Math.min(1, (scrollProgress - 0.65) / 0.35));
                  const angle = ((i * 30 + petalProgress * 20) * Math.PI) / 180;
                  const distance = 90 + petalProgress * 60;
                  const controlDistance = 120 + petalProgress * 80;
                  const petalWidth = 30 - petalProgress * 8;
                  
                  return (
                    <path
                      key={`outer-petal-${i}`}
                      d={`M ${500 - petalWidth / 2} ${410} Q ${500 + Math.cos(angle) * controlDistance} ${440 + Math.sin(angle) * controlDistance} ${500 + Math.cos(angle) * distance} ${480 + Math.sin(angle) * distance}`}
                      stroke="white"
                      strokeWidth={2}
                      fill="white"
                      opacity={Math.max(0.08, 0.25 - petalProgress * 0.1)}
                      transform={`rotate(${(angle * 180) / Math.PI} 500 500)`}
                    />
                  );
                })}
              </>
            )}
            
            {/* ROSE CENTER - grows with bloom (0.3+) */}
            {scrollProgress > 0.3 && (
              <circle
                cx="500"
                cy="500"
                r={Math.max(15, 20 + (scrollProgress - 0.3) / 0.7 * 35)}
                fill="white"
                opacity={Math.min(0.65, 0.35 + (scrollProgress - 0.3) / 0.7 * 0.4)}
              />
            )}
          </svg>
        </div>

        {/* Floating orbs that pulse */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ opacity: 1 - scrollProgress * 0.5 }} />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s', opacity: 1 - scrollProgress * 0.3 }} />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-white/10 backdrop-blur-sm">
        <div className="flex items-center gap-3 font-display font-bold text-2xl group">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white font-bold text-lg glow-effect">
            E
          </div>
          <span className="text-white">Execute</span>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:flex text-white/70 hover:text-white transition-colors">
            For Partners
          </Button>
          <a href="/api/login">
            <Button className="premium-button font-semibold px-6 bg-white text-blue-900 hover:bg-white/90">
              Sign In
            </Button>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span className="text-sm font-semibold text-white">Accepting new candidates for Q4 2025</span>
          </div>
          
          {/* Main Heading */}
          <h1 className="font-display font-bold text-6xl md:text-8xl tracking-tight leading-[1.05] mb-8 text-white animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
            <span className="block mb-2">Bridge the gap between</span>
            <span className="text-white/90"><i>training</i> and <i>execution.</i></span>
          </h1>
          
          {/* Subheading */}
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-12 leading-relaxed font-light animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Stop waiting passively. <span className="font-semibold text-white italic">Execute</span> connects you with <span className="font-semibold text-white">real institutional work</span> during your <i>training</i>, so you graduate with verifiable experience.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <a href="/api/login">
              <Button size="lg" className="premium-button text-lg px-10 py-7 h-auto rounded-xl font-semibold bg-white text-blue-900 hover:bg-white/90 shadow-2xl">
                Start Your Journey
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
            </a>
            <Button variant="outline" size="lg" className="text-lg px-10 py-7 h-auto rounded-xl font-semibold border-2 border-white text-white hover:bg-white/10 transition-all duration-300">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl mb-4 text-white">Why Execute?</h2>
            <p className="text-white/70 text-xl max-w-2xl mx-auto">Everything you need to turn training into real career opportunities</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Trophy,
                title: "Real Tasks",
                desc: "Don't just learn theory. Complete actual tasks posted by institutional partners and build real-world experience.",
                color: "from-white/20 to-white/10"
              },
              {
                icon: CheckCircle2,
                title: "Verifiable Output",
                desc: "Build a portfolio of approved work that proves your competence to employers. No theory, pure proof.",
                color: "from-white/20 to-white/10"
              },
              {
                icon: Users,
                title: "Institutional Network",
                desc: "Get noticed by top organizations while you're still in training. Build relationships that lead to jobs.",
                color: "from-white/20 to-white/10"
              }
            ].map((feature, i) => (
              <div key={i} className="group bg-white/10 border border-white/20 backdrop-blur rounded-2xl p-8 transition-all duration-500 hover:bg-white/20">
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3 text-white">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended content sections to make page longer */}
      <section className="relative py-32 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-bold text-5xl md:text-6xl mb-8 text-white">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Enroll in Training", desc: "Join our comprehensive employment readiness program" },
              { step: "2", title: "Get Real Tasks", desc: "Start working on actual tasks from institutional partners" },
              { step: "3", title: "Build Portfolio", desc: "Graduate with verified work experience and job offers" }
            ].map((item, i) => (
              <div key={i} className="bg-white/10 border border-white/20 backdrop-blur rounded-2xl p-8 hover:bg-white/15 transition-all">
                <div className="text-white/50 font-display font-bold text-6xl mb-4">{item.step}</div>
                <h3 className="font-display font-bold text-2xl mb-3 text-white">{item.title}</h3>
                <p className="text-white/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-bold text-5xl md:text-6xl mb-8 text-white">What Our Partners Say</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: "Alex Johnson", role: "HR Director", company: "Tech Corp", quote: "Execute provided us with candidates who already understood our work environment." },
              { name: "Sarah Chen", role: "Hiring Manager", company: "Finance Inc", quote: "The quality of prepared talent is remarkable. They hit the ground running." }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white/10 border border-white/20 backdrop-blur rounded-2xl p-8 hover:bg-white/15 transition-all">
                <p className="text-white/80 mb-6 italic">"{testimonial.quote}"</p>
                <p className="font-display font-bold text-white">{testimonial.name}</p>
                <p className="text-white/60 text-sm">{testimonial.role} at {testimonial.company}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Final CTA Section */}
      <section className="relative py-32 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-bold text-5xl md:text-6xl mb-6 text-white">Ready to bridge the gap?</h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">Join hundreds of candidates who are transforming their careers through real work and institutional partnerships.</p>
          <a href="/api/login">
            <Button size="lg" className="premium-button text-lg px-12 py-7 h-auto rounded-xl font-semibold bg-white text-blue-900 hover:bg-white/90 shadow-2xl">
              Get Started Today
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
