import type { Task } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Calendar, Building, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";

export function TaskCard({ task }: { task: Task }) {
  return (
    <div className="premium-card p-6 flex flex-col h-full bg-white relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500" />
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <Badge variant={task.status === "open" ? "default" : "secondary"} className="uppercase tracking-wider text-[10px] font-bold">
          {task.status}
        </Badge>
        {task.createdAt && (
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {format(new Date(task.createdAt), "MMM d, yyyy")}
          </span>
        )}
      </div>

      <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2 relative z-10 font-display">
        {task.title}
      </h3>
      
      <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1 relative z-10">
        {task.description}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50 relative z-10">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Building className="w-4 h-4 text-primary" />
          <span>Partner Task</span>
        </div>
        
        <Link href={`/tasks/${task.id}`}>
          <button className="flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group/btn">
            View Details
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </Link>
      </div>
    </div>
  );
}
