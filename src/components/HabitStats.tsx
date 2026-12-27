import { Box, Paper, Typography } from "@mui/material";
import useHabitStore from "../store/store";

const HabitStats = () => {
  const { habits } = useHabitStore();
  const getCompletedToday = () => {
    const today = new Date().toISOString().split("T")[0];
    return habits.filter((habit) => habit.completedDates.includes(today));
  };

  const longestStreak = () => {
    return habits.reduce((longest, habit) => {
      const dates = [...habit.completedDates].sort();

      let currentStreak = 0;
      let maxStreak = 0;
      let previousDate: Date | null = null;

      dates.forEach((date) => {
        const currentDate = new Date(`${date}T00:00:00`);

        if (
          previousDate &&
          currentDate.getTime() - previousDate.getTime() === 24 * 60 * 60 * 1000
        ) {
          currentStreak++;
        } else {
          currentStreak = 1;
        }

        maxStreak = Math.max(maxStreak, currentStreak);
        previousDate = currentDate;
      });

      return Math.max(longest, maxStreak);
    }, 0);
  };
  return (
    <Box sx={{ mt: 2 }}>
      <Paper elevation={2} sx={{ p: 2 }}>
        <Typography variant="h6">Habits Statistics</Typography>

        <Typography variant="body2">Total Habits: {habits.length}</Typography>
        <Typography variant="body2">
          Completed Today: {getCompletedToday().length}
        </Typography>
        <Typography variant="body2">
          Longest Streak: {longestStreak()}
        </Typography>
      </Paper>
    </Box>
  );
};

export default HabitStats;
