import Layout from "@/components/Layout";
import { useTask } from "@/hooks/use-tasks";
import { useCreateSubmission } from "@/hooks/use-submissions";
import { useRoute, Link } from "wouter";
import { Loader2, ArrowLeft, CheckCircle, Send, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

const submissionSchema = z.object({
  content: z.string().min(10, "Submission must be at least 10 characters"),
});

type SubmissionForm = z.infer<typeof submissionSchema>;

export default function TaskDetails() {
  const [, params] = useRoute("/tasks/:id");
  const id = parseInt(params?.id || "0");
  const { data: task, isLoading } = useTask(id);
  const { mutate: submitWork, isPending } = useCreateSubmission();
  const { toast } = useToast();

  const form = useForm<SubmissionForm>({
    resolver: zodResolver(submissionSchema),
  });

  const onSubmit = (data: SubmissionForm) => {
    submitWork(
      { taskId: id, content: data.content },
      {
        onSuccess: () => {
          toast({
            title: "Work Submitted!",
            description: "Your submission has been sent for review.",
          });
          form.reset();
        },
        onError: (err) => {
          toast({
            title: "Error",
            description: err.message,
            variant: "destructive",
          });
        },
      }
    );
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="h-[60vh] grid place-items-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!task) return <Layout><div>Task not found</div></Layout>;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
        <Link href="/tasks">
          <Button variant="ghost" className="pl-0 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Task Board
          </Button>
        </Link>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge variant={task.status === "open" ? "default" : "secondary"}>
                  {task.status.toUpperCase()}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Posted {task.createdAt && format(new Date(task.createdAt), "MMM d, yyyy")}
                </span>
              </div>
              <h1 className="text-4xl font-display font-bold text-foreground">{task.title}</h1>
            </div>

            <div className="prose prose-blue max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed">{task.description}</p>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-blue-900 mb-1">Before you start</h4>
                <p className="text-sm text-blue-700">
                  Ensure you have read the requirements carefully. Submissions are reviewed by partners within 48 hours.
                  Quality work increases your employment readiness score.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-1">
            <div className="premium-card p-6 sticky top-24 bg-white">
              <h3 className="font-display font-bold text-xl mb-4">Submit Your Work</h3>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Solution / Evidence</label>
                  <Textarea 
                    placeholder="Describe your work or paste a link to your solution..." 
                    className="min-h-[150px] resize-none"
                    {...form.register("content")}
                  />
                  {form.formState.errors.content && (
                    <p className="text-xs text-destructive mt-1">{form.formState.errors.content.message}</p>
                  )}
                </div>

                <Button 
                  type="submit" 
                  className="w-full premium-button" 
                  disabled={isPending || task.status !== 'open'}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" /> Submit Work
                    </>
                  )}
                </Button>
                
                {task.status !== 'open' && (
                  <p className="text-xs text-center text-muted-foreground">
                    This task is closed for new submissions.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
