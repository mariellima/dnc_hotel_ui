'use client';
import TextField from '@/components/Form/TextField';
import { useState } from 'react';

const PasswordFields = () => {
  const [passwordMatches, setpasswordMatches] = useState<boolean>(true);

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const confirmPassword = event.target.value;
    const passwordInput = document.getElementById(
      'password',
    ) as HTMLInputElement;
    const password = passwordInput.value;

    setpasswordMatches(confirmPassword === password);
  };

  return (
    <>
      <TextField
        label="Senha"
        type="password"
        id="password"
        name="password"
        className="mt-2"
        required
      />
      <TextField
        label="Confirmar Senha"
        type="password"
        id="confirm-password"
        name="confirm-password"
        onChange={handlePasswordChange}
        className="mt-2"
        required
        error={passwordMatches ? false : 'As senhas não coincidem'}
      />
    </>
  );
};

export default PasswordFields;
