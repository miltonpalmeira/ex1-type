"use client"
import Image from 'next/image';
import Square from './components/Square';
import Person from './components/Person';
import { useState } from 'react';

export default function Home() {
  function calcular(num1: number, num2: number) {
    return num1 + num2;
  }

  function handleClick(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log(nome);
    console.log(senha);

    setNome('');
    setSenha('');
    document.querySelector('form')?.reset();
  }

  // Criar as states (useState) para capturar os dados do formulário
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  
  return (
    <div>
      <h1>Cadastro de Usuário</h1>
      <form onSubmit={handleClick}>
        <div>
            <label htmlFor="name">Digite o seu nome: </label>
            <input type="text" name="name" id="name" placeholder="Digite seu nome" onChange={(e) => setNome(e.target.value)} />
        </div>
        <div>
            <label htmlFor="password">Digite a sua senha: </label>
            <input type="password" name="password" id="password" placeholder="Digite sua senha" onChange={(e) => setSenha(e.target.value)} />
        </div>
        <div>
            <input type="submit" value="Cadastrar" />
        </div>
      </form>

      {nome}
      {senha}

      {/* {nome && <p>Cadastrado com sucesso!</p>} */}

      {/* <Person nome='Milton' idade={19} profissao='Professor' imagem='' /> */}

      {/* <p>Hello World!</p>
      <p>Segundo parágrafo</p>
      <p>Seja bem vindo, {nome}</p>
      <p>A soma de 2 + 2 é igual a {calcular(2, 2)}</p>
      {/* <Image
        src="https://cdn.motor1.com/images/mgl/BXxB0M/s3/ferrari-f80.jpg"
        width={400}
        height={300}
      /> */}

      {/* <Square /> */}
    </div>
  )
}