import { useState, useEffect } from "react";
import "./Courses.css";
import sec3main from '../../assets/sec3main.png'

export default function Courses() {
  const items = ["Камінь", "Ножиці", "Папір"];
  const [result, setResult] = useState("");
// 
  function play(item) {
    const pc = items[Math.floor(Math.random() * 3)];
    if (item === pc) setResult("Нічия");
    else if (
      (item === "Камінь" && pc === "Ножиці") ||
      (item === "Ножиці" && pc === "Папір") ||
      (item === "Папір" && pc === "Камінь")
    ) setResult("Ви виграли");
    else setResult("Ви програли");
  }
// 
const [count, setCount] = useState(0);

const [secret] = useState(() => Math.floor(Math.random() * 100) + 1);
const [guess, setGuess] = useState("");
const [hint, setHint] = useState("");

function check() {
  if (Number(guess) === secret) {
    setHint("Вгадали!");
  } else if (Number(guess) < secret) {
    setHint("Мало");
  } else {
    setHint("Багато");
  }
}
// 
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const [todo, setTodo] = useState("");
  const [list, setList] = useState([]);

  function addTodo() {
    if (todo !== "") {
      setList([...list, todo]);
      setTodo("");
    }
  }

  function deleteTodo(index) {
    setList(list.filter((_, i) => i !== index));
  }

  /*КАЛЬКУЛЯТОР */
  const [calc, setCalc] = useState("");
  const [a, setA] = useState(null);
  const [op, setOp] = useState("");

  function num1() { setCalc(calc + "1"); }
  function num2() { setCalc(calc + "2"); }
  function num3() { setCalc(calc + "3"); }
  function num4() { setCalc(calc + "4"); }
  function num5() { setCalc(calc + "5"); }
  function num6() { setCalc(calc + "6"); }
  function num7() { setCalc(calc + "7"); }
  function num8() { setCalc(calc + "8"); }
  function num9() { setCalc(calc + "9"); }
  function num0() { setCalc(calc + "0"); }

  function plus() { setA(Number(calc)); setOp("+"); setCalc(""); }
  function minus() { setA(Number(calc)); setOp("-"); setCalc(""); }
  function mult() { setA(Number(calc)); setOp("*"); setCalc(""); }
  function div() { setA(Number(calc)); setOp("/"); setCalc(""); }

  function equal() {
    const b = Number(calc);
    if (op === "+") setCalc(String(a + b));
    if (op === "-") setCalc(String(a - b));
    if (op === "*") setCalc(String(a * b));
    if (op === "/") setCalc(String(a / b));
    setA(null);
    setOp("");
  }

  function clearCalc() {
    setCalc("");
    setA(null);
    setOp("");
  }

  const styles = {
    backgroundImage: `url(${sec3main})`,
    backgroundSize: 'cover',
    height: '100vh'
  }
  return (
    <section className="courses">
      <div className="main" style={styles}>
        <button>МАТЕМАТИКА&JAVASCRIPT</button>
      </div>



      <div className="container">

        <div className="box">
          <h3>Камінь Ножиці Папір</h3>
          <button onClick={() => play("Камінь")}>Камінь</button>
          <button onClick={() => play("Ножиці")}>Ножиці</button>
          <button onClick={() => play("Папір")}>Папір</button>
          <p>{result}</p>
        </div>

        <div className="box">
          <h3>Лічильник</h3>
          <p>{count}</p>
          <button onClick={() => setCount(count + 1)}>+</button>
          <button onClick={() => setCount(count - 1)}>-</button>
        </div>

        <div className="box">
          <h3>Вгадай число</h3>
          <input value={guess} onChange={e => setGuess(e.target.value)} />
          <button onClick={check}>Перевірити</button>
          <p>{hint}</p>
        </div>

        <div className="box">
          <h3>Годинник</h3>
          <p>{time.toLocaleTimeString()}</p>
        </div>

        <div className="box">
          <h3>Калькулятор</h3>

          <div className="calc-value">{calc || 0}</div>

          <div className="calc-buttons">
            <button onClick={num1}>1</button>
            <button onClick={num2}>2</button>
            <button onClick={num3}>3</button>
            <button onClick={plus}>+</button>

            <button onClick={num4}>4</button>
            <button onClick={num5}>5</button>
            <button onClick={num6}>6</button>
            <button onClick={minus}>-</button>

            <button onClick={num7}>7</button>
            <button onClick={num8}>8</button>
            <button onClick={num9}>9</button>
            <button onClick={mult}>*</button>

            <button onClick={clearCalc}>C</button>
            <button onClick={num0}>0</button>
            <button onClick={equal}>=</button>
            <button onClick={div}>/</button>
          </div>
        </div>

        <div className="box">
          <h3>Список справ</h3>
          <input value={todo} onChange={e => setTodo(e.target.value)} />
          <button onClick={addTodo}>Додати</button>

          <ul>
            {list.map((item, i) => (
              <li key={i}>
                {item}
                <button onClick={() => deleteTodo(i)}>X</button>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
