// Enforcing exact types coming back from our Supabase client
export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}