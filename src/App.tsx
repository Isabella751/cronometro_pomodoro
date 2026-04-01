import "./styles/global.css";
import "./styles/theme.css";
import { Heading } from "./components/Heading";
import { Container } from "./components/Container";
import { Logo } from "./components/Logo";
import { Menu } from "./components/Menu";
import { CountDown } from "./components/CountDown";
import { DefaultInput } from "./components/DefaultInput";
import { Cycles } from "./components/Cycles";
import { DefaultButton } from "./components/DefaultButton";
import { CirclePlay, CircleStop } from "lucide-react";
import { Footer } from "./components/Footer";
import { useState } from "react";
import { MainTemplates } from "./templates/MainTemplates";
export function App() {
  // aqui dá para criar variáveis e funções
  // é uma lista criando o número, e função setNumero e usando um useState com valor 0;
  const [numero, setNumero] = useState(0);
  function handleClick() {
    //prevState var local atribuo o valor +1 nela, então ela armazena o valor antigo e soma mais 1;
    setNumero(prevState => prevState + 1);
  }
  return (
    <>
    <Heading><MainTemplates /></Heading>
    <Heading>
      Número: <span id='numero'>{numero}</span>
    </Heading>
    {/* handleClick é chamado e incrementa de 1 em 1 em todo o código que possua a variável numero */}
    <button onClick={handleClick}>Aumentar Número</button>
      <Container>
        <Logo />
      </Container>

      <Container>
        <Menu />
      </Container>

      <Container>
        <CountDown />
      </Container>

      <Container>
        <form className="form" action="">
          <div className="formRow">
            <DefaultInput
              id="meuInput"
              type="text"
              labelText={numero}
              placeholder="digite algo"
            />
          </div>
          <div className="formRow">
            <Cycles />
          </div>
          <div className="formRow">
            <DefaultButton icon={<CirclePlay />} color="green" />
            <DefaultButton icon={<CircleStop />} color="red" />
          </div>
        </form>
      </Container>

      <Container>
        <Footer />
      </Container>
    </>
  );
}
