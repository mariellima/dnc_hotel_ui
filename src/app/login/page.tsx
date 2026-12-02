'use client';
import Button from '@/components/Button';
import TextField from '@/components/Form/TextField';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import React from 'react';

export default function LoginPage() {
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const email = form.email.value;
    const password = form.password.value;

    await signIn('credentials', {
      redirect: false,
      email,
      password,
    });
  };

  return (
    <article className="flex flex-col items-center justify-center min-h-screen bg-white">
      <span>Entrar ou cadastrar-se</span>

      <h3 className="text-2xl font-bold mt-4">Bem vindo a DNC Hotel!</h3>

      <form className="w-full" onSubmit={handleSubmit}>
        <TextField
          id="email"
          name="email"
          type="email"
          label="E-mail"
          className="mt-2"
          required
        />
        <TextField
          id="password"
          name="password"
          type="password"
          label="Senha"
          className="mt-2"
          required
        />
        <Button type="submit" appearance="primary" className="mt-4 w-full">
          Continuar
        </Button>
      </form>
      <span className="mt-4">Ou</span>
      <Link href="/cadastro" className="mt-2 text-blue-600">
        Cadastre-se
      </Link>
      <Link href="/esqueci-senha" className="mt-2 text-blue-600">
        Esqueci minha senha
      </Link>
    </article>
  );
}
