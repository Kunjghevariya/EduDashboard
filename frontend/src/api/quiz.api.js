import api, {
  extractApiData,
} from "./axios";

export const getQuizzes = async (params = {}) => {
  const response = await api.get("/quizzes", {
    params,
  });

  return extractApiData(response);
};

export const getQuizById = async (id) => {
  const response = await api.get(
    `/quizzes/${id}`
  );

  return extractApiData(response);
};

export const submitQuiz = async (
  quizId,
  answers
) => {
  const response = await api.post(
    `/quizzes/${quizId}/submit`,
    {
      answers,
    }
  );

  return extractApiData(response);
};

export const createQuiz = async (data) => {
  const response = await api.post("/quizzes", data);

  return extractApiData(response);
};
