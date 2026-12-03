'use client';
import Button from '@/components/Button';
import ImageField from '@/components/Form/ImageField';
import TextField from '@/components/Form/TextField';
import Link from 'next/link';

const CadastrarPage = () => {
  return (
    <section className="max-w-96 w-full flex justify-center items-center flex-col py-4 px-6 border border-light-grey-500 rounded-2xl">
      <span>Entrar ou cadastrar-se</span>
      <form className="w-full">
        <ImageField name="avatar" label="Selecionar foto" id="avatar" />
        <TextField
          label="Digite o nome completo"
          type="text"
          id="name"
          name="name"
          className="mt-2"
          required
        />
        <TextField
          label="E-mail"
          type="email"
          id="email"
          name="email"
          className="mt-2"
          required
        />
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
          id="confirm-Password"
          name="confirm-Password"
          className="mt-2"
          required
        />
        <Button appearance="primary" type="submit" className="mt-2">
          Cadastrar-se
        </Button>
      </form>
      <span className="mt-2">ou</span>
      <Link href="/login" className="my-2">
        Já possuo um cadastro
      </Link>
    </section>
  );
};

export default CadastrarPage;
