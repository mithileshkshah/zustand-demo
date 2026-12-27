import { CheckCircle, Delete } from "@mui/icons-material";
import {
  Box,
  Button,
  Chip,
  Grid,
  LinearProgress,
  Paper,
  Typography,
} from "@mui/material";
import useHabitStore, { type Habit } from "../store/store";
import { HABIT_FREQUENCY } from "../enums/habit-frequency.type";

const HabitList = () => {
  const { habits, removeHabit, toggleHabit } = useHabitStore();

  const [today] = new Date().toISOString().split("T");

  const getStreak = (habit: Habit) => {
    const currentDate = new Date();
    let streak = 0;
    while (true) {
      const [dateString] = currentDate.toISOString().split("T");
      if (habit.completedDates.includes(dateString)) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  };

  const getColor = (frequency: HABIT_FREQUENCY) => {
    const colors: Record<HABIT_FREQUENCY, "warning" | "success"> = {
      [HABIT_FREQUENCY.DAILY]: "warning",
      [HABIT_FREQUENCY.WEEKLY]: "success",
    };

    return colors[frequency];
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 4 }}>
      {habits.map((h) => (
        <Paper key={h.id} elevation={2} sx={{ p: 2 }}>
          <Grid container spacing={2}>
            {/* Habit details */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h6">{h.name}</Typography>
              <Chip
                label={h.frequency.toUpperCase()}
                size="small"
                color={getColor(h.frequency)}
              />
            </Grid>

            {/* Action buttons */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: { xs: "stretch", sm: "flex-end" },
                  alignItems: "stretch",
                  gap: 1,
                }}
              >
                <Button
                  fullWidth
                  variant="outlined"
                  color={
                    h.completedDates.includes(today) ? "success" : "primary"
                  }
                  startIcon={<CheckCircle />}
                  onClick={() => toggleHabit(h.id, today)}
                >
                  {h.completedDates.includes(today)
                    ? "Completed"
                    : "Mark Complete"}
                </Button>

                <Button
                  fullWidth
                  variant="outlined"
                  color="error"
                  startIcon={<Delete />}
                  onClick={() => removeHabit(h.id)}
                >
                  Remove
                </Button>
              </Box>
            </Grid>
          </Grid>
          <Box sx={{ mt: 2 }}>
            <Typography> Current Streak: {getStreak(h)}</Typography>
            <LinearProgress
              variant="determinate"
              value={(getStreak(h) / 30) * 100}
              sx={{ mt: 1 }}
            ></LinearProgress>
          </Box>
        </Paper>
      ))}
    </Box>
  );
};

export default HabitList;
