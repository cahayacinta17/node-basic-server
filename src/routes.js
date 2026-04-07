export function handleRoutes(req, res) {
  if (req.url === "/" && req.method === "GET") {
    res.write("Home Page");
    res.end();
  } 
  else if (req.url === "/about" && req.method === "GET") {
    res.write("About Page");
    res.end();
  } 
  else if (req.url === "/api" && req.method === "GET") {
    const data = {
      nama: "Ripal",
      pekerjaan: "Belajar Node.js"
    };

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  } 
  else {
    res.writeHead(404);
    res.end("404 Not Found");
  }
}