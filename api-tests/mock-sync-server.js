const http = require("http");

const submissions = new Map();

const server = http.createServer((req, res) => {
    if (req.method === "POST" && req.url === "/sync-survey") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);

                if (!data.submission_id || !data.worker_id || !data.local_survey_id) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({
                        message: "Missing required fields"
                    }));
                }

                if (submissions.has(data.submission_id)) {
                    res.writeHead(409, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({
                        message: "Submission already synced"
                    }));
                }

                submissions.set(data.submission_id, data);

                res.writeHead(201, { "Content-Type": "application/json" });
                res.end(JSON.stringify({
                    message: "Survey synced successfully",
                    submission_id: data.submission_id,
                    worker_id: data.worker_id,
                    local_survey_id: data.local_survey_id,
                    total_saved: submissions.size
                }));
            } catch (error) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Invalid JSON" }));
            }
        });

    } else if (req.method === "GET" && req.url === "/submissions") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify([...submissions.values()]));
    } else {
        res.writeHead(404);
        res.end("Not Found");
    }
});

server.listen(3000, () => {
    console.log("Mock Sync API running at http://localhost:3000");
});