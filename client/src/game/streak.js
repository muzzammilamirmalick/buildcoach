// A streak is how many days in a row you have done something.
// Dates are saved as "YYYY-MM-DD" in the user's own time zone, so a day means their day.

function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getDays() {
  const now = new Date();
  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);

  return { today: toDateString(now), yesterday: toDateString(yesterday) };
}

// The streak after doing something today.
export function nextStreak(progress, days) {
  if (progress.lastActiveDate === days.today) {
    return progress.streakDays;
  }

  if (progress.lastActiveDate === days.yesterday) {
    return progress.streakDays + 1;
  }

  return 1;
}

// The streak to show right now. If you missed a whole day, it has ended.
export function currentStreak(progress, days) {
  const isStillGoing = progress.lastActiveDate === days.today || progress.lastActiveDate === days.yesterday;
  return isStillGoing ? progress.streakDays : 0;
}
