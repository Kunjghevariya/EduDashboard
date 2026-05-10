import api, {
  extractApiData,
} from "./axios";

export const createLesson = async (data) => {
  const response = await api.post("/lessons", data);

  return extractApiData(response);
};
