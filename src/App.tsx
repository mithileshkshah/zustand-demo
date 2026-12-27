import { Box, Button, Container, Typography } from "@mui/material";
import { useState } from "react";
import AddHabit from "./components/AddHabit";
import HabitList from "./components/HabitList";
import HabitStats from "./components/HabitStats";
import useHabitStore from "./store/store";

function App() {
  const [enableAdd, setEnableAdd] = useState(false);
  const { habits, isLoading } = useHabitStore();

  const handleEnableAdd = () => {
    setEnableAdd((prev) => !prev);
  };

  return !isLoading ? (
    <Container>
      <Box sx={{ mb: 2 }}>
        <Button
          variant="outlined"
          color="success"
          onClick={handleEnableAdd}
          sx={{ mt: 2 }}
        >
          Add Habit
        </Button>
        {enableAdd && <AddHabit></AddHabit>}
        <HabitList></HabitList>
        {habits.length != 0 && <HabitStats></HabitStats>}
      </Box>
    </Container>
  ) : (
    <Typography>Loading</Typography>
  );
}

export default App;
