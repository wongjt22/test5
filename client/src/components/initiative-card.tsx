import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { GripVertical, MoreHorizontal, Edit, Trash2 } from "lucide-react";
import type { Initiative } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface InitiativeCardProps {
  initiative: Initiative;
  onDragStart: () => void;
  onDragEnd: () => void;
}

const TEAM_COLORS = {
  Engineering: "team-engineering",
  Design: "team-design",
  Marketing: "team-marketing",
  Sales: "team-sales",
};

const TEAM_BADGE_COLORS = {
  Engineering: "bg-blue-100 text-blue-800",
  Design: "bg-purple-100 text-purple-800",
  Marketing: "bg-orange-100 text-orange-800",
  Sales: "bg-green-100 text-green-800",
};

const PRIORITY_COLORS = {
  High: "priority-high",
  Medium: "priority-medium",
  Low: "priority-low",
};

export default function InitiativeCard({ initiative, onDragStart, onDragEnd }: InitiativeCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const deleteInitiativeMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/initiatives/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/initiatives"] });
      toast({
        title: "Initiative deleted",
        description: "The initiative has been successfully deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete initiative. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    onDragStart();
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    onDragEnd();
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this initiative?")) {
      deleteInitiativeMutation.mutate(initiative.id);
    }
  };

  const teamColorClass = TEAM_COLORS[initiative.team as keyof typeof TEAM_COLORS] || "";
  const teamBadgeClass = TEAM_BADGE_COLORS[initiative.team as keyof typeof TEAM_BADGE_COLORS] || "bg-gray-100 text-gray-800";
  const priorityColorClass = PRIORITY_COLORS[initiative.priority as keyof typeof PRIORITY_COLORS] || "";

  return (
    <Card 
      className={`initiative-card ${teamColorClass} ${isDragging ? "dragging" : ""} cursor-move`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      data-testid={`card-initiative-${initiative.id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="drag-handle text-muted-foreground" data-testid="handle-drag">
            <GripVertical className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span 
              className={`${priorityColorClass} text-white text-xs px-2 py-1 rounded-full font-medium`}
              data-testid={`badge-priority-${initiative.priority.toLowerCase()}`}
            >
              {initiative.priority}
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-6 w-6 p-0"
                  data-testid="button-initiative-menu"
                >
                  <MoreHorizontal className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem data-testid="button-edit-initiative">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={handleDelete}
                  className="text-destructive"
                  data-testid="button-delete-initiative"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        
        <h4 
          className="font-semibold text-foreground mb-2" 
          data-testid={`text-initiative-title-${initiative.id}`}
        >
          {initiative.title}
        </h4>
        
        <p 
          className="text-sm text-muted-foreground mb-3" 
          data-testid={`text-initiative-description-${initiative.id}`}
        >
          {initiative.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span 
            className={`text-xs px-2 py-1 rounded-full ${teamBadgeClass}`}
            data-testid={`badge-team-${initiative.team.toLowerCase()}`}
          >
            {initiative.team}
          </span>
          <span 
            className="text-xs text-muted-foreground"
            data-testid={`text-duration-${initiative.id}`}
          >
            {initiative.duration}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
