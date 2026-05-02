// src/app/page.js
import Banner from "@/components/Banner";

import LearningTips from "@/components/LearningTips"; 


/**
 * Fetches course data from the internal API.
 * Uses 'revalidate' to cache data for an hour to improve performance.
 */
async function getPopularCourses() {
  try {
    // Note: Ensure your local server is running on port 3000
    const res = await fetch("http://localhost:3000/api/courses", { 
      next: { revalidate: 3600 } 
    });

    if (!res.ok) {
      console.error("Failed to fetch courses");
      return [];
    }

    const data = await res.json();
    
    // Returns the top 3 courses based on rating
    return data.sort((a, b) => b.rating - a.rating).slice(0, 3);
  } catch (error) {
    console.error("Error fetching courses:", error);
    return [];
  }
}

export default async function Home() {
  const popularCourses = await getPopularCourses();

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* 🎥 Hero Section: Large Banner/Slider */}
      <section>
        <Banner />
      </section>

      {/* 🔥 Popular Courses Section: Highlighting Top 3 Rated Items */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Most Popular Courses 🚀
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Join thousands of students learning the most in-demand skills from industry experts.
          </p>
        </div>

        {popularCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-gray-50 rounded-2xl border-2 border-dashed">
            <p className="text-gray-500">Currently updating our course list. Check back soon!</p>
          </div>
        )}
      </section>

      {/* 📌 Learning Tips Section: Educational value-add */}
      <section>
        <LearningTips />
      </section>

      {/* 🏆 Top Instructors Section: Building trust with experts */}
     
    </div>
  );
}