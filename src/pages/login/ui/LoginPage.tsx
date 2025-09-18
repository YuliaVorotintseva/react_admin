import {
  email,
  PasswordInput,
  required,
  SimpleForm,
  TextInput,
  useLogin,
  useNotify,
} from "react-admin";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import type { FieldValues } from "react-hook-form";

interface LoginFormData {
  email: string;
  password: string;
}

export const LoginPage = () => {
  const login = useLogin();
  const notify = useNotify();

  const handleSubmit = (data: FieldValues) => {
    const { email, password } = data as LoginFormData;
    login({ username: email, password: password }).catch(() =>
      notify("Invalid email or password", { type: "error" }),
    );
  };

  return (
    <Box
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <Card sx={{ width: 400, p: 3 }}>
        <CardContent>
          <Typography variant="h3" align="center" gutterBottom>
            Авторизация
          </Typography>
          <SimpleForm onSubmit={handleSubmit} toolbar={false}>
            <TextInput
              source="email"
              label="Email"
              type="email"
              fullWidth
              validate={[required(), email()]}
            />
            <PasswordInput
              source="password"
              label="Password"
              fullWidth
              validate={required()}
              helperText={false}
            />
            <Button type="submit" variant="contained" color="primary" fullWidth>
              Войти
            </Button>
          </SimpleForm>
        </CardContent>
      </Card>
    </Box>
  );
};
