import {
    getF2Status,
    getF2Calendar,
    getF2Schedule
} from "./api/routes/f2.js";

export default {
    async fetch(request) {
        const url = new URL(request.url);
        const path = url.pathname;

        if (path === "/") {
            return Response.json({
                status: "success",
                message: "Motorsport Quiz API is running!"
            });
        }

        if (path === "/api/f2/status") {
            return Response.json(getF2Status());
        }

        const calendarMatch = path.match(/^\/api\/f2\/calendar\/(\d{4})$/);

        if (calendarMatch) {
            return Response.json(
                getF2Calendar(Number(calendarMatch[1]))
            );
        }

        const scheduleMatch = path.match(
            /^\/api\/f2\/schedule\/(\d{4})(?:\/(\d+))?$/
        );

        if (scheduleMatch) {
            return Response.json(
                getF2Schedule(scheduleMatch[1], scheduleMatch[2])
            );
        }

        return Response.json({
            status: "error",
            message: "Not found."
        }, { status: 404 });
    }
};
