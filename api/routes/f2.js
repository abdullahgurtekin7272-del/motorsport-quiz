import { getF2Calendar as readF2Calendar } from "../services/f2Calendar.js";
import { getF2Schedule as readF2Schedule } from "../services/f2Schedule.js";

function getF2Status() {
    return {
        status: "success",
        series: "Formula 2",
        message: "Formula 2 API is ready!"
    };
}

function getF2Calendar(year) {
    const data = readF2Calendar(Number(year));

    if (!data) {
        return {
            status: "error",
            message: "Calendar not found for this season."
        };
    }

    return {
        status: "success",
        data: data
    };
}

function getF2Schedule(year, round) {
    const data = readF2Schedule(year, round);

    if (!data) {
        return {
            status: "error",
            message: "Schedule not found."
        };
    }

    return {
        status: "success",
        data: data
    };
}

export {
    getF2Status,
    getF2Calendar,
    getF2Schedule
};
