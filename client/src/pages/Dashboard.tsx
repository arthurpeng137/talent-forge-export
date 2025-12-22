import { useAuth } from "@/hooks/use-auth";
import { usePrograms } from "@/hooks/use-programs";
import { useTasks } from "@/hooks/use-tasks";
import { useSubmissions } from "@/hooks/use-submissions";
import { DashboardCard } from "@/components/DashboardCard";
import { TaskCard } from "@/components/TaskCard";
import Layout from "@/components/Layout";
import { GraduationCap, CheckSquare, Clock, ArrowUpRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: programs, isLoading: programsLoading } = usePrograms();
  const { data: tasks, isLoading: tasksLoading } = useTasks();
  const { data: submissions, isLoading: subsLoading } = useSubmissions();

  const isLoading = programsLoading || tasksLoading || subsLoading;

  if (isLoading) {
    return (
      <Layout>
        <div className="h-[60vh] grid place-items-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  const activeTasks = tasks?.filter(t => t.status === 'open') || [];
  const mySubmissions = submissions?.filter(s => s.candidateId === user?.id) || [];
  const completedCount = mySubmissions.filter(s => s.status === 'approved').length;

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">
              Welcome back, {user?.firstName}
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's what's happening with your training today.
            </p>
          </div>
          <Link href="/tasks">
            <Button className="premium-button">
              Find New Tasks
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <DashboardCard
            title="Active Programs"
            value={programs?.length || 0}
            label="Enrolled courses"
            icon={GraduationCap}
            href="/programs"
            color="primary"
          />
          <DashboardCard
            title="Available Tasks"
            value={activeTasks.length}
            label="Ready for execution"
            icon={CheckSquare}
            href="/tasks"
            color="accent"
          />
          <DashboardCard
            title="Completed Work"
            value={completedCount}
            label="Verified submissions"
            icon={Clock}
            color="green"
            trend="+12% this week"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold font-display">Recommended Tasks</h2>
              <Link href="/tasks" className="text-sm font-medium text-primary hover:underline flex items-center">
                View All <ArrowUpRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {activeTasks.slice(0, 4).map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
              {activeTasks.length === 0 && (
                <div className="col-span-2 p-12 text-center border-2 border-dashed border-border rounded-2xl bg-muted/20">
                  <CheckSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">No active tasks</h3>
                  <p className="text-muted-foreground">Check back later for new opportunities.</p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-bold font-display">Recent Activity</h2>
            <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
              <div className="space-y-6">
                {mySubmissions.length > 0 ? (
                  mySubmissions.slice(0, 5).map((sub, i) => (
                    <div key={sub.id} className="flex gap-4 pb-6 border-b border-border last:border-0 last:pb-0">
                      <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                        sub.status === 'approved' ? 'bg-emerald-500' : 
                        sub.status === 'rejected' ? 'bg-red-500' : 'bg-amber-500'
                      }`} />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Task Submission #{sub.taskId}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          Status: <span className="capitalize font-medium">{sub.status}</span>
                        </p>
                        {sub.feedback && (
                          <div className="mt-2 p-2 bg-muted rounded text-xs text-muted-foreground italic">
                            "{sub.feedback}"
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No recent activity. Start a task!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
