import Layout from "@/components/Layout";
import { useProgram, useProgramModules } from "@/hooks/use-programs";
import { useRoute, Link } from "wouter";
import { Loader2, ArrowLeft, PlayCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProgramDetails() {
  const [, params] = useRoute("/programs/:id");
  const id = parseInt(params?.id || "0");
  const { data: program, isLoading: progLoading } = useProgram(id);
  const { data: modules, isLoading: modLoading } = useProgramModules(id);

  if (progLoading || modLoading) {
    return (
      <Layout>
        <div className="h-[60vh] grid place-items-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!program) return <Layout><div>Program not found</div></Layout>;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
        <Link href="/programs">
          <Button variant="ghost" className="pl-0 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Programs
          </Button>
        </Link>

        <div className="space-y-4">
          <h1 className="text-4xl font-display font-bold text-foreground">{program.title}</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">{program.description}</p>
        </div>

        <div className="space-y-6 pt-6">
          <h2 className="text-2xl font-display font-bold">Curriculum</h2>
          <div className="grid gap-4">
            {modules?.sort((a,b) => a.order - b.order).map((module, index) => (
              <div 
                key={module.id} 
                className="premium-card p-6 flex items-center gap-6 group cursor-pointer hover:border-primary/50"
              >
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-lg font-bold text-muted-foreground group-hover:bg-primary group-hover:text-white transition-colors">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-1">{module.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {module.content.substring(0, 100)}...
                  </p>
                </div>
                <div className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="w-8 h-8" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
