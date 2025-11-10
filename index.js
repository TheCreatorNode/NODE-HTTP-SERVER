const http = require("http");

const stateMap = {
  abia: "lorem2",
  bauchi: "someybbndsu",
  akwa: "bduibsufudnucnhuc",
};

const server = http.createServer((req, res) => {
  const state = req.url.split("/")[2];

  if (req.url === "/") return res.end("hello, from the server");

  if (stateMap[state] && req.method === "GET") {
    return res.end(stateMap[state]);
  }

  if (req.url === "/all" && req.method == "GET") {
    console.log(req.url);
    jsonData = JSON.stringify(stateMap);
    console.log(jsonData);
    res.end(jsonData);
  }

  if (req.url.startsWith("/remove/") && req.method === "DELETE") {
    if (stateMap[state]) {
      const entries = Object.entries(stateMap);
      const filterEntries = entries.filter(([key, value]) => key !== state);
      const filterObject = Object.fromEntries(filterEntries);
      return res.end(JSON.stringify(filterObject));
    } else {
      res.end(JSON.stringify({ message: "state not found" }));
    }
  }

  if (req.url.startsWith("/edit/") && req.method === "PATCH") {
    let body = "";
    req.on("data", (chunk) => (body += chunk.toString()));

    req.on("end", () => {
      let updateObject = JSON.parse(body);
      const new_key = updateObject.key;
      const new_value = updateObject.value;
      if (stateMap[state]) {
        stateMap[state].key = new_key;
        stateMap[state].value = new_value;
        console.log(`${state} was sucessfully updated`);
      } else {
        console.log(`invalid state parmeter`);
      }
      res.writeHead(200, { "Content-type": "application/json" });
      res.end(JSON.stringify(updateObject));
    });
  }
});

// server.listen(3011);

//remove...... '/remove/name'.... remove a state
//edit......'/edit/name'.... edit a state

// const stateMap = [
// //   { state: "Kaduna", motto: "Centre of learning" },
// //   { state: "akwaibom", motto: "The promised land" },
// //   { state: "kano", motto: "centre of commerce" },
// //   { state: "Lagos", motto: "centre of excellence" },
// // ];

// // const server = http.createServer((req, res) => {
// //   const state = req.url.split("/")[2];

// //   if (req.url === "/all" && req.method === "GET") {
// //     return res.end(JSON.stringify(stateMap));
// //   }

// //   if (req.url.startsWith("/edit/") && req.method === "PATCH") {
// //     const state = req.url.split("/")[2];
// //     console.log(state);
// //     let body = "";
// //     req.on("data", (chunk) => (body += chunk.toString()));

// //     req.on("end", () => {
// //       let updateState = JSON.parse(body);
// //       let index = stateMap.findIndex(
// //         (el) => el.state.toLowerCase() === state.toLowerCase()
// //       );
// //       let new_name = updateState.state;
// //       let new_motto = updateState.motto;
// //       console.log(index);
// //       if (index !== -1) {
// //         stateMap[index].state = new_name;
// //         stateMap[index].motto = new_motto;

// //         res.writeHead(200, {
// //           "content-type": "application/json",
// //         });
// //         res.end(JSON.stringify(updateState));
// //         console.log(`state updated`);
// //       } else {
// //         res.writeHead(401, { "content-type": "application/json" });
// //         res.end(JSON.stringify({ error: "state not found" }));
// //       }
// //     });
// //   }
// // });

server.listen(3000);
