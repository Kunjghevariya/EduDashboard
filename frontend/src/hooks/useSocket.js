import { io } from "socket.io-client";

const socketBaseUrl =
  import.meta.env.VITE_SOCKET_URL ||
  (
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:5001/api"
  ).replace(/\/api$/, "");

const socket = io(socketBaseUrl, {
  autoConnect: true,
});

const useSocket = () => {
  return socket;
};

export default useSocket;
