const F2_CALENDAR = {
    2026: {
        season: 2026,
        source: "FIA",
        lastVerified: "2026-12-20",
        rounds: [
            { round: 1, name: "Melbourne", country: "Australia", start: "2026-03-06", end: "2026-03-08" },
            { round: 2, name: "Miami", country: "USA", start: "2026-05-01", end: "2026-05-03" },
            { round: 3, name: "Montreal", country: "Canada", start: "2026-05-22", end: "2026-05-24" },
            { round: 4, name: "Monte Carlo", country: "Monaco", start: "2026-06-04", end: "2026-06-07" },
            { round: 5, name: "Barcelona", country: "Spain", start: "2026-06-12", end: "2026-06-14" },
            { round: 6, name: "Spielberg", country: "Austria", start: "2026-06-26", end: "2026-06-28" },
            { round: 7, name: "Silverstone", country: "Great Britain", start: "2026-07-03", end: "2026-07-05" },
            { round: 8, name: "Spa-Francorchamps", country: "Belgium", start: "2026-07-17", end: "2026-07-19" },
            { round: 9, name: "Budapest", country: "Hungary", start: "2026-07-24", end: "2026-07-26" },
            { round: 10, name: "Monza", country: "Italy", start: "2026-09-04", end: "2026-09-06" },
            { round: 11, name: "Madrid", country: "Spain", start: "2026-09-11", end: "2026-09-13" },
            { round: 12, name: "Baku", country: "Azerbaijan", start: "2026-09-24", end: "2026-09-26" },
            { round: 13, name: "Lusail", country: "Qatar", start: "2026-11-27", end: "2026-11-29" },
            { round: 14, name: "Yas Marina", country: "UAE", start: "2026-12-04", end: "2026-12-06" }
        ]
    },

    2027: {
        season: 2027,
        source: "FIA",
        lastVerified: "2026-12-20",
        rounds: [
            { round: 1, name: "Sakhir", country: "Bahrain", start: "2027-03-12", end: "2027-03-14" },
            { round: 2, name: "Jeddah", country: "Saudi Arabia", start: "2027-03-19", end: "2027-03-21" },
            { round: 3, name: "Melbourne", country: "Australia", start: "2027-04-02", end: "2027-04-04" },
            { round: 4, name: "Montreal", country: "Canada", start: "2027-05-20", end: "2027-05-23" },
            { round: 5, name: "Monte Carlo", country: "Monaco", start: "2027-06-03", end: "2027-06-06" },
            { round: 6, name: "Silverstone", country: "Great Britain", start: "2027-07-02", end: "2027-07-04" },
            { round: 7, name: "Spielberg", country: "Austria", start: "2027-07-09", end: "2027-07-11" },
            { round: 8, name: "Monza", country: "Italy", start: "2027-09-03", end: "2027-09-05" },
            { round: 9, name: "Madrid", country: "Spain", start: "2027-09-10", end: "2027-09-12" },
            { round: 10, name: "Baku", country: "Azerbaijan", start: "2027-09-24", end: "2027-09-26" },
            { round: 11, name: "Istanbul Park", country: "Türkiye", start: "2027-10-01", end: "2027-10-03" },
            { round: 12, name: "Mexico City", country: "Mexico", start: "2027-10-29", end: "2027-10-31" },
            { round: 13, name: "Lusail", country: "Qatar", start: "2027-12-03", end: "2027-12-05" },
            { round: 14, name: "Yas Marina", country: "UAE", start: "2027-12-10", end: "2027-12-12" }
        ]
    }
};

function getF2Calendar(year) {
    return F2_CALENDAR[year] || null;
}

export {
    F2_CALENDAR,
    getF2Calendar
};
