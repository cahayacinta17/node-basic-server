import http from "http";
import { handleRoutes } from "./routes.js";

const server = http.createServer((req, res) => {
  handleRoutes(req, res);
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});