import Button from '@/components/Button/index';
import ImageField from '@/components/Form/ImageField';
import TextField from '@/components/Form/TextField';
import Link from 'next/link';
import Pagination from '@/components/Pagination';
import Alert from '@/components/Alert';

export default function Home() {
  return (
    <section>
      pagina principal
      <Button>clique em mim</Button>
      <Button appearance="secondary">clique em mim</Button>
      <Link href="/teste">ir para teste</Link>
      <TextField label="Nome Completo" id="full_name" name="full_name" />
      <ImageField
        label="Selecionar Foto de Perfil"
        id="profile_picture"
        name="profile_picture"
        defaultValue="/default-profile.jpg"
      />
      <Pagination currentPage={1} destination="/" totalPages={100} />
      <Alert type="success">Operação realizada com sucesso!</Alert>
      <Alert type="danger">Falha na operação. Tente novamente.</Alert>
    </section>
  );
}
