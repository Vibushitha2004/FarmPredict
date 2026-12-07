import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { History, Trash2, Clock } from "lucide-react";
import { getHistory, deleteHistoryEntry, type HistoryEntry } from "@/lib/localStorage";
import { formatDistanceToNow } from "date-fns";

interface HistoryPanelProps {
  onSelect: (data: any) => void;
}

export default function HistoryPanel({ onSelect }: HistoryPanelProps) {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteHistoryEntry(id);
    setHistory(getHistory());
  };

  if (history.length === 0) return null;

  return (
    <Card>
      <CardHeader className="cursor-pointer hover-elevate" onClick={() => setIsOpen(!isOpen)}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-primary" />
            <CardTitle className="text-base">Recent Predictions</CardTitle>
          </div>
          <Badge variant="secondary" data-testid="badge-history-count">
            {history.length}
          </Badge>
        </div>
        <CardDescription>
          {isOpen ? "Click to collapse" : "Click to view your recent farm data"}
        </CardDescription>
      </CardHeader>
      {isOpen && (
        <CardContent className="space-y-2">
          {history.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between gap-2 p-3 rounded-lg border hover-elevate cursor-pointer"
              onClick={() => onSelect(entry.data)}
              data-testid={`history-entry-${entry.id}`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline" className="text-xs">
                    {entry.cropType}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDistanceToNow(entry.timestamp, { addSuffix: true })}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {entry.data.acreage} acres • {entry.data.soilMoisture}% moisture
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => handleDelete(entry.id, e)}
                data-testid={`button-delete-${entry.id}`}
              >
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            </div>
          ))}
        </CardContent>
      )}
    </Card>
  );
}
