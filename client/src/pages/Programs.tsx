import Layout from "@/components/Layout";
import { usePrograms } from "@/hooks/use-programs";
import { Loader2, BookOpen, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";

export default function Programs() {
  const { data: programs, isLoading } = usePrograms();

  if (isLoading) {
    return (
      <Layout>
        <div className="h-[60vh] grid place-items-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Training Programs</h1>
          <p className="text-muted-foreground mt-2">
            Master the skills required for formal employment.
          </p>
        </div>

        <div className="grid gap-6">
          {programs?.map((program) => (
            <div key={program.id} className="group premium-card p-0 flex flex-col md:flex-row overflow-hidden bg-white">
              {/* Decorative side bar */}
              <div className="w-full md:w-2 bg-primary group-hover:w-4 transition-all duration-300" />
              
              <div className="p-6 md:p-8 flex-1 flex flex-col md:flex-row gap-6 md:items-center justify-between">
                <div className="space-y-3 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                      Certification Track
                    </Badge>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {program.description}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Link href={`/programs/${program.id}`}>
                    <button className="premium-button bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      View Modules
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
