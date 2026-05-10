import {
  getCourses,
  getCourseById,
  getLessonsByCourse,
  markLessonComplete,
  createCourse,
  updateCourse,
} from "../../api/course.api";

const courseService = {
  getCourses,
  getCourseById,
  getLessonsByCourse,
  markLessonComplete,
  createCourse,
  updateCourse,
};

export default courseService;
