import Image from 'next/image'

export default function Person(props: { nome: string, idade: number, 
    profissao: string, imagem: string
 }) {
    return (
        <div>
            <Image src={props.imagem} alt={props.nome} />
            <h1>Nome: {props.nome}</h1>
            <h2>Idade: {props.idade}</h2>
            <p>Profissão: {props.profissao}</p>
        </div>
    )
}