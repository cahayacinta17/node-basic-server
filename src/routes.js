import { URL } from "url";

export function handleRoutes(req, res) {
  const myUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = myUrl.pathname;

  if (pathname === "/" && req.method === "GET") {
    res.write("Home Page");
    res.end();
  } 
  else if (pathname === "/about" && req.method === "GET") {
    res.write("About Page");
    res.end();
  } 
  else if (pathname === "/status" && req.method === "GET") {
    const data = {
      nama: "Ripal Rusdiansyah",
      status: "Masih berproses",
      harapan: "Bisa sukses jadi programmer"
    };

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  } 
  else if (pathname === "/contact" && req.method === "GET") {
    const data = {
      contact: "hubungi saya di email: khildarusdiansyah@gmail.com"
    };

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  }
  else if (pathname === "/api" && req.method === "GET") {
    const nama = myUrl.searchParams.get("nama");

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      message: `Halo ${nama || "Guest"}`
    }));
  } 
  else {
    res.writeHead(404);
    res.end("404 Not Found");
  }
}