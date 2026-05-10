import api, {
  extractApiData,
} from "./axios";

export const loginUser = async (data) => {
  const response = await api.post("/auth/login", data);

  return extractApiData(response);
};

export const registerUser = async (data) => {
  const response = await api.post("/auth/register", data);

  return extractApiData(response);
};

export const getProfile = async () => {
  const response = await api.get("/users/profile");

  return extractApiData(response);
};
