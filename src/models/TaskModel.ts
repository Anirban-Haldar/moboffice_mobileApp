export interface Task {
  id: string;
  name: string;
  details: string;
  status: "Assign" | "Complete";
  pics: string | null;
}