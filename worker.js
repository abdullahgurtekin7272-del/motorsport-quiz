import {
    getF2Status,
    getF2Calendar,
    getF2Schedule
} from "./api/routes/f2.js";

const ALLOWED_ORIGIN = "https://" + "motorsport-quiz.web.app";

function jsonResponse(data, status, origin) {
    const headers = {
        "Content-Type": "application/json",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Vary": "Origin"
    };

    if (origin === ALLOWED_ORIGIN) {
        headers["Access-Control-Allow-Origin"] = ALLOWED_ORIGIN;
    }

    return new Response(JSON.stringify(data), {
        status,
        headers
    });
}

export default {
    async fetch(request) {
        const origin = request.headers.get("Origin");

        if (request.method === "OPTIONS") {
            return new Response(null, {
                status: 204,
                headers: {
                    "Access-Control-Allow-Origin":
                        origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
                    "Access-Control-Allow-Methods": "GET, OPTIONS",
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Max-Age": "86400",
                    "Vary": "Origin"
                }
            });
        }

        const url = new URL(request.url);
        const path = url.pathname;

        if (request.method !== "GET") {
            return jsonResponse({
                status: "error",
                message: "Method not allowed."
            }, 405, origin);
        }

        if (path === "/") {
            return jsonResponse({
                status: "success",
                message: "Motorsport Quiz API is running!"
            }, 200, origin);
        }

        if (path === "/api/f2/status") {
            return jsonResponse(getF2Status(), 200, origin);
        }

        const calendarMatch = path.match(
            /^\/api\/f2\/calendar\/(\d{4})$/
        );

        if (calendarMatch) {
            return jsonResponse(
                getF2Calendar(Number(calendarMatch[1])),
                200,
                origin
            );
        }

        const scheduleMatch = path.match(
            /^\/api\/f2\/schedule\/(\d{4})(?:\/(\d+))?$/
        );

        if (scheduleMatch) {
            return jsonResponse(
                getF2Schedule(scheduleMatch[1], scheduleMatch[2]),
                200,
                origin
            );
        }

        return jsonResponse({
            status: "error",
            message: "Not found."
        }, 404, origin);
    }
};
