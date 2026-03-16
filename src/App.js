import Input from "./components/Input"
import Button from "./components/Button"

import { Container, Content, Row } from "./styles";
import { useState } from "react";

const App = () => {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState('0');

  const handleOnClear = () => {
    setCurrentNumber('0');
    setFirstNumber('0');
    setOperation('');
  };

  const handleAddNumber = (number) => {
    setCurrentNumber(prev => `${prev === '0' ? '' : prev}${number}`)
  };

  const handleSumNumber = () => {
    if(firstNumber === '0'){
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('+');
    } else {
      const sum = Number(firstNumber) + Number(currentNumber);
      setCurrentNumber(String(sum));
      setOperation('')
    }
  }

  const handleMinusNumber = () => {
    if(firstNumber === '0'){
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('-');
    } else {
      const sub = Number(firstNumber) - Number(currentNumber);
      setCurrentNumber(String(sub));
      setOperation('')
    }
  }

  const handleMultiNumber = () => {
    if(firstNumber === '0'){
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('x');
    } else {
      const multi = Number(firstNumber) * Number(currentNumber);
      setCurrentNumber(String(multi));
      setOperation('');
    }
  }

  const handleDivisionNumber = () => {
    if(firstNumber === '0'){
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('/');
    } else {
      const div = Number(firstNumber) / Number(currentNumber);
      setCurrentNumber(String(div));
      setOperation('');
    }
  }

  const handleEquals = () => {
    if(firstNumber !== '0' && operation !== '' && currentNumber !== '0'){
      switch(operation){
        case '+':
          handleSumNumber();
          break;
        case '-':
          handleMinusNumber();
          break;
        case 'x':
          handleMultiNumber();
          break;
        case '/':
          handleDivisionNumber();
          break;
        default:
          break;
      }
    }
  }

  return (
    <Container>{/* conteiner principal centralizando o conteúdo */}
      <Content>{/* conteúdo quadrado criado ao centro */}
        <Input value={currentNumber} />
        <Row>
          <Button label="." onClick={() => handleAddNumber('.')}/>
          <Button label="C" onClick={handleOnClear}/>
          <Button label="x" onClick={handleMultiNumber}/>
          <Button label="/" onClick={handleDivisionNumber}/>
        </Row>
        <Row>
          <Button label="9" onClick={() => handleAddNumber('9')}/>
          <Button label="8" onClick={() => handleAddNumber('8')}/>
          <Button label="7" onClick={() => handleAddNumber('7')}/>
          <Button label="-" onClick={handleMinusNumber}/>
        </Row>
        <Row>
          <Button label="6" onClick={() => handleAddNumber('6')}/>
          <Button label="5" onClick={() => handleAddNumber('5')}/>
          <Button label="4" onClick={() => handleAddNumber('4')}/>
          <Button label="+" onClick={handleSumNumber}/>
        </Row>
        <Row>
          <Button label="3" onClick={() => handleAddNumber('3')}/>
          <Button label="2" onClick={() => handleAddNumber('2')}/>
          <Button label="1" onClick={() => handleAddNumber('1')}/>
          <Button label="=" onClick={handleEquals}/>
        </Row>
        <Row><Button label="0" onClick={() => handleAddNumber('0')}/></Row>
      </Content>
    </Container>
  );
}

export default App;
