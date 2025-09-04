import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Construction, Download, Share, Plus, Calendar, List, LayoutGrid, ClipboardList, AlertCircle, Users, Clock } from "lucide-react";
import TimelineView from "@/components/timeline-view";
import AddInitiativeModal from "@/components/add-initiative-modal";
import type { Initiative } from "@shared/schema";

export default function RoadmapPage() {
  const [teamFilter, setTeamFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [view, setView] = useState<"timeline" | "board" | "list">("timeline");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: initiatives = [], isLoading } = useQuery<Initiative[]>({
    queryKey: ["/api/initiatives"],
  });

  const filteredInitiatives = initiatives.filter((initiative) => {
    const teamMatch = teamFilter === "all" || initiative.team === teamFilter;
    const priorityMatch = priorityFilter === "all" || initiative.priority === priorityFilter;
    return teamMatch && priorityMatch;
  });

  const stats = {
    total: initiatives.length,
    highPriority: initiatives.filter(i => i.priority === "High").length,
    teams: new Set(initiatives.map(i => i.team)).size,
    avgDuration: initiatives.length > 0 ? 
      Math.round(initiatives.reduce((acc, i) => {
        const weeks = parseInt(i.duration.replace(/\D/g, '')) || 0;
        return acc + weeks;
      }, 0) / initiatives.length) : 0
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-muted-foreground">Loading roadmap...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Construction className="text-primary-foreground w-4 h-4" />
              </div>
              <h1 className="text-xl font-semibold text-foreground">Product Roadmap</h1>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="sm"
                data-testid="button-export"
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                data-testid="button-share"
              >
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button 
                onClick={() => setIsModalOpen(true)}
                data-testid="button-add-initiative"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Initiative
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Filters and Controls */}
      <div className="bg-muted border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-muted-foreground">Teams:</label>
              <Select value={teamFilter} onValueChange={setTeamFilter}>
                <SelectTrigger className="w-32" data-testid="select-team-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Teams</SelectItem>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                  <SelectItem value="Design">Design</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Sales">Sales</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-muted-foreground">Priority:</label>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-32" data-testid="select-priority-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <Button variant="ghost" size="sm" data-testid="button-year">
                <Calendar className="w-4 h-4 mr-2" />
                2024
              </Button>
              <div className="flex bg-background border border-border rounded-md">
                <Button
                  variant={view === "timeline" ? "default" : "ghost"}
                  size="sm"
                  className="rounded-r-none"
                  onClick={() => setView("timeline")}
                  data-testid="button-timeline-view"
                >
                  Timeline
                </Button>
                <Button
                  variant={view === "board" ? "default" : "ghost"}
                  size="sm"
                  className="rounded-none border-l border-border"
                  onClick={() => setView("board")}
                  data-testid="button-board-view"
                >
                  <LayoutGrid className="w-4 h-4 mr-2" />
                  Board
                </Button>
                <Button
                  variant={view === "list" ? "default" : "ghost"}
                  size="sm"
                  className="rounded-l-none border-l border-border"
                  onClick={() => setView("list")}
                  data-testid="button-list-view"
                >
                  <List className="w-4 h-4 mr-2" />
                  List
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {view === "timeline" && (
          <TimelineView initiatives={filteredInitiatives} />
        )}
        
        {view === "board" && (
          <div className="text-center py-12 text-muted-foreground">
            Board view coming soon...
          </div>
        )}
        
        {view === "list" && (
          <div className="text-center py-12 text-muted-foreground">
            List view coming soon...
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">Total Initiatives</h3>
                <ClipboardList className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold text-foreground mt-1" data-testid="text-total-initiatives">
                {stats.total}
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">High Priority</h3>
                <AlertCircle className="w-4 h-4 text-destructive" />
              </div>
              <p className="text-2xl font-bold text-destructive mt-1" data-testid="text-high-priority">
                {stats.highPriority}
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">Teams Involved</h3>
                <Users className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold text-foreground mt-1" data-testid="text-teams-involved">
                {stats.teams}
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">Avg Duration</h3>
                <Clock className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold text-foreground mt-1" data-testid="text-avg-duration">
                {stats.avgDuration}w
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <AddInitiativeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
