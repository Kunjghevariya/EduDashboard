import api, {
  extractApiData,
} from "./axios";

export const getCourses = async (params = {}) => {
  const response = await api.get("/courses", {
    params,
  });

  return extractApiData(response);
};

export const getCourseById = async (id) => {
  const response = await api.get(`/courses/${id}`);

  return extractApiData(response);
};

export const getLessonsByCourse = async (
  courseId
) => {
  const response = await api.get(
    `/lessons/course/${courseId}`
  );

  return extractApiData(response);
};

export const markLessonComplete = async (
  lessonId
) => {
  const response = await api.put(
    `/lessons/${lessonId}/complete`
  );

  return extractApiData(response);
};

export const createCourse = async (data) => {
  const response = await api.post("/courses", data);

  return extractApiData(response);
};

export const updateCourse = async (id, data) => {
  const response = await api.put(
    `/courses/${id}`,
    data
  );

  return extractApiData(response);
};
