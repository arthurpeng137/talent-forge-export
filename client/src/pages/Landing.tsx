import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Redirect } from "wouter";
import { ArrowRight, CheckCircle2, Trophy, Users, Zap, Code2, TrendingUp } from "lucide-react";

export default function Landing() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div className="min-h-screen grid place-items-center">Loading...</div>;
  if (user) return <Redirect to="/" />;

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 -z-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-border/20 backdrop-blur-sm">
        <div className="flex items-center gap-3 font-display font-bold text-2xl group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg glow-effect">
            E
          </div>
          <span className="gradient-underline">Execute</span>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:flex text-muted-foreground hover:text-foreground transition-colors">
            For Partners
          </Button>
          <a href="/api/login">
            <Button className="premium-button font-semibold px-6 bg-gradient-to-r from-primary to-accent">
              Sign In
            </Button>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Accepting new candidates for Q4 2025</span>
          </div>
          
          {/* Main Heading */}
          <h1 className="font-display font-bold text-6xl md:text-8xl tracking-tight leading-[1.05] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
            <span className="block mb-2">Bridge the gap between</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">training and execution.</span>
          </h1>
          
          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed font-light animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Stop waiting passively. <span className="font-semibold text-foreground">Execute</span> connects you with real institutional work during your training, so you graduate with verifiable experience.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <a href="/api/login">
              <Button size="lg" className="premium-button text-lg px-10 py-7 h-auto rounded-xl font-semibold bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-2xl">
                Start Your Journey
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
            </a>
            <Button variant="outline" size="lg" className="text-lg px-10 py-7 h-auto rounded-xl font-semibold border-2 hover:bg-muted/80 transition-all duration-300">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-24 px-6 border-t border-border/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">Why Execute?</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">Everything you need to turn training into real career opportunities</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Trophy,
                title: "Real Tasks",
                desc: "Don't just learn theory. Complete actual tasks posted by institutional partners and build real-world experience.",
                color: "from-primary/20 to-primary/10"
              },
              {
                icon: CheckCircle2,
                title: "Verifiable Output",
                desc: "Build a portfolio of approved work that proves your competence to employers. No theory, pure proof.",
                color: "from-accent/20 to-accent/10"
              },
              {
                icon: Users,
                title: "Institutional Network",
                desc: "Get noticed by top organizations while you're still in training. Build relationships that lead to jobs.",
                color: "from-purple-500/20 to-purple-500/10"
              }
            ].map((feature, i) => (
              <div key={i} className="group glass rounded-2xl p-8 transition-all duration-500 hover:shadow-xl hover:bg-white/20">
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 px-6 border-t border-border/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { number: "500+", label: "Active Candidates" },
              { number: "50+", label: "Institutional Partners" },
              { number: "95%", label: "Success Rate" },
              { number: "12 weeks", label: "Avg. to Employment" }
            ].map((stat, i) => (
              <div key={i} className="glass rounded-xl p-8 text-center group hover:bg-white/20 transition-all duration-300">
                <p className="font-display font-bold text-4xl md:text-5xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2 group-hover:scale-105 transition-transform">
                  {stat.number}
                </p>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6 border-t border-border/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">Ready to bridge the gap?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">Join hundreds of candidates who are transforming their careers through real work and institutional partnerships.</p>
          <a href="/api/login">
            <Button size="lg" className="premium-button text-lg px-12 py-7 h-auto rounded-xl font-semibold bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-2xl">
              Get Started Today
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
