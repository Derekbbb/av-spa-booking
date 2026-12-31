// Booking rules shared by the browser and the server
(function (exports) {
    const CAPACITY = 2; // two therapists
    const BUFFER = 15;

    const toMinutes = time => {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes;
    };

    const openingHours = date => new Date(`${date}T00:00:00`).getDay() === 0
        ? { start: '08:00', end: '13:00' }
        : { start: '08:00', end: '20:00' };

    // Back-to-back treatments for the same guest count as one visit
    function toVisits(entries) {
        const visits = new Map();
        entries.forEach((entry, index) => {
            const key = entry.guestKey || `entry-${index}`;
            const start = toMinutes(entry.time);
            const end = start + Number(entry.duration);
            const visit = visits.get(key);
            if (visit) {
                visit.start = Math.min(visit.start, start);
                visit.end = Math.max(visit.end, end);
            } else {
                visits.set(key, { start, end, guests: Number(entry.groupSize) || 1 });
            }
        });
        return [...visits.values()];
    }

    // All arguments must be for the same date; `requested` is one new booking, `booked` are other people's
    function isAvailable(date, requested, booked, blocks) {
        const hours = openingHours(date);
        const wanted = toVisits(requested);
        const covers = (visit, minute) => visit.start <= minute && minute < visit.end;

        // One booking at a time, with a gap before and after it
        const taken = toVisits(booked).some(b => wanted.some(v =>
            v.start < b.end + BUFFER && b.start < v.end + BUFFER));
        const open = wanted.every(v => v.start >= toMinutes(hours.start) && v.end <= toMinutes(hours.end));
        const blocked = wanted.some(v => blocks.some(b =>
            v.start < toMinutes(b.endTime) && v.end > toMinutes(b.startTime)));
        // The busiest moment is always at the start of some visit
        const full = wanted.some(({ start }) =>
            wanted.filter(v => covers(v, start)).reduce((sum, v) => sum + v.guests, 0) > CAPACITY);

        return open && !taken && !blocked && !full;
    }

    Object.assign(exports, { isAvailable, openingHours });
})(typeof module === 'object' ? module.exports : (window.Availability = {}));
