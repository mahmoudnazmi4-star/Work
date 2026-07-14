function calculateAge(birthDate) {
    const now = new Date();
    const birth = new Date(birthDate);

    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    let hours = now.getHours() - birth.getHours();

    // Fix negatives step by step
    if (hours < 0) {
        hours += 24;
        days--;
    }

    if (days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
    }

    if (months < 0) {
        months += 12;
        years--;
    }

    return {
        years,
        months,
        days,
        hours
    };
}

// Example usage

function liveAge(birthDate) {
    setInterval(() => {
        const age = calculateAge(birthDate);
        console.clear();
        console.log(`${age.years}y ${age.months}m ${age.days}d ${age.hours}h`);
    }, 1000);
}

liveAge("2002-10-15T14:30:00");