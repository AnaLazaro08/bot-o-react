import { Fragment } from "react/jsx-runtime";

//configurando a interface
interface Props {
  nome: String;
}




function Mensagem(dados:Props){


    //let nome = 'josue'
    const {nome} = dados


    return (
        <Fragment>
            <div className="alert alert-primary" role="alert">
                Eu {nome} Sai do zero em react
            </div>
        </Fragment>
    )
}




//Permitindo que outro módulos usem
// a funcao mensagem
export default Mensagem;
