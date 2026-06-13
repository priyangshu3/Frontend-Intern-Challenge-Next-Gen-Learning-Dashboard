import { supabase } from '@/utils/supabase';
import { Course } from '@/types';
import Sidebar from '@/components/sidebar';
import BentoGrid from '@/components/bento-grid';

// Bypassing Next.js aggressive route caching to show live database changes on page reload
export const revalidate = 0;

async function fetchActiveCourses(): Promise<Course[]> {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Database connection breakdown:', error.message);
    throw new Error('Could not fetch dashboard payload.');
  }

  return data || [];
}

export default async function DashboardRoot() {
  const courses = await fetchActiveCourses();

  return (
    <div className="flex min-h-screen bg-[#09090b] text-zinc-50 overflow-x-hidden selection:bg-purple-500/20 antialiased">
      {/* Semantic Layout Wrapper */}
      <Sidebar />
      
      <main className="flex-1 p-4 sm:p-6 md:p-10 lg:p-14 transition-all duration-300">
        <BentoGrid courses={courses} />
      </main>
    </div>
  );
}