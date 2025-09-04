import { useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Card } from "@/components/ui/card";
import InitiativeCard from "./initiative-card";
import type { Initiative } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface TimelineViewProps {
  initiatives: Initiative[];
}

const QUARTERS = [
  { id: "Q1", label: "Q1 2024", subtitle: "Jan - Mar" },
  { id: "Q2", label: "Q2 2024", subtitle: "Apr - Jun" },
  { id: "Q3", label: "Q3 2024", subtitle: "Jul - Sep" },
  { id: "Q4", label: "Q4 2024", subtitle: "Oct - Dec" },
];

export default function TimelineView({ initiatives }: TimelineViewProps) {
  const queryClient = useQueryClient();
  const [draggedItem, setDraggedItem] = useState<Initiative | null>(null);

  const updateInitiativeMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<Initiative> }) => {
      return await apiRequest("PATCH", `/api/initiatives/${id}`, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/initiatives"] });
    },
  });

  const handleDrop = (quarter: string, initiative: Initiative) => {
    if (initiative.quarter !== quarter) {
      updateInitiativeMutation.mutate({
        id: initiative.id,
        updates: { quarter }
      });
    }
  };

  const initiativesByQuarter = initiatives.reduce((acc, initiative) => {
    if (!acc[initiative.quarter]) {
      acc[initiative.quarter] = [];
    }
    acc[initiative.quarter].push(initiative);
    return acc;
  }, {} as Record<string, Initiative[]>);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="mb-6">
        {/* Quarter Headers */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          {QUARTERS.map((quarter) => (
            <div key={quarter.id} className="text-center py-3 bg-card border border-border rounded-lg">
              <h3 className="font-semibold text-foreground" data-testid={`text-quarter-${quarter.id}`}>
                {quarter.label}
              </h3>
              <p className="text-sm text-muted-foreground">{quarter.subtitle}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Content */}
      <div className="timeline-grid bg-card border border-border rounded-lg p-6 overflow-x-auto">
        <div className="grid grid-cols-4 gap-4 min-w-[800px]">
          {QUARTERS.map((quarter) => (
            <TimelineColumn
              key={quarter.id}
              quarter={quarter.id}
              initiatives={initiativesByQuarter[quarter.id] || []}
              onDrop={handleDrop}
              draggedItem={draggedItem}
              setDraggedItem={setDraggedItem}
            />
          ))}
        </div>
      </div>
    </DndProvider>
  );
}

interface TimelineColumnProps {
  quarter: string;
  initiatives: Initiative[];
  onDrop: (quarter: string, initiative: Initiative) => void;
  draggedItem: Initiative | null;
  setDraggedItem: (item: Initiative | null) => void;
}

function TimelineColumn({ 
  quarter, 
  initiatives, 
  onDrop, 
  draggedItem, 
  setDraggedItem 
}: TimelineColumnProps) {
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedItem) {
      onDrop(quarter, draggedItem);
      setDraggedItem(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div 
      className="space-y-4 min-h-[400px]" 
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      data-testid={`column-${quarter}`}
    >
      {initiatives.map((initiative) => (
        <InitiativeCard
          key={initiative.id}
          initiative={initiative}
          onDragStart={() => setDraggedItem(initiative)}
          onDragEnd={() => setDraggedItem(null)}
        />
      ))}
      
      {initiatives.length === 0 && (
        <div className="bg-dashed border-2 border-dashed border-border rounded-lg p-8 flex items-center justify-center text-muted-foreground min-h-[200px]">
          <div className="text-center">
            <div className="text-2xl mb-2">+</div>
            <p className="text-sm">Drop initiative here</p>
          </div>
        </div>
      )}
    </div>
  );
}
