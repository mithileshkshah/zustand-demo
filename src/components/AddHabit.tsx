import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { HABIT_FREQUENCY } from "../enums/habit-frequency.type";
import useHabitStore from "../store/store";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  frequency: z
    .union([z.enum(HABIT_FREQUENCY), z.literal("")])
    .refine((value) => value !== "", "Please select a frequency"),
});

type FormValues = z.input<typeof formSchema>;
type ValidatedFormValues = z.output<typeof formSchema>;
const AddHabit = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues, any, ValidatedFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      frequency: "",
    },
  });

  const { addHabit } = useHabitStore();

  const onSubmit = (data: ValidatedFormValues) => {
    const { name, frequency } = data;
    addHabit(name, frequency);
    reset();
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      sx={{
        mt: 4,
        display: "flex",
        flexDirection: "column",
        gap: 2.5,
        "& .MuiFormHelperText-root": {
          textAlign: "start",
          mx: 0,
        },
      }}
    >
      <Typography variant="h6" component="h1">
        Add Habit
      </Typography>
      <Controller
        name="name"
        control={control}
        render={({ field }) => (
          <TextField
            size="small"
            {...field}
            label="Name"
            fullWidth
            error={!!errors.name}
            helperText={errors.name?.message}
          />
        )}
      />
      <Controller
        name="frequency"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth size="small" error={!!errors.frequency}>
            <InputLabel id="frequency-label">Frequency</InputLabel>
            <Select {...field} labelId="frequency-label" label="Frequency">
              <MenuItem value={HABIT_FREQUENCY.DAILY}>Daily</MenuItem>
              <MenuItem value={HABIT_FREQUENCY.WEEKLY}>Weekly</MenuItem>
            </Select>
            {errors.frequency && (
              <FormHelperText>{errors.frequency.message}</FormHelperText>
            )}
          </FormControl>
        )}
      />
      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={isSubmitting}
      >
        Submit
      </Button>
    </Box>
  );
};

export default AddHabit;
