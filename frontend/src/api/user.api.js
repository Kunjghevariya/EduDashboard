import api, {
  extractApiData,
} from "./axios";

export const getUsers = async (params = {}) => {
  const response = await api.get("/users", {
    params,
  });

  return extractApiData(response);
};

export const createTeacher = async (data) => {
  const response = await api.post(
    "/users/teachers",
    {
      ...data,
      role: "TEACHER",
    }
  );

  return extractApiData(response);
};
