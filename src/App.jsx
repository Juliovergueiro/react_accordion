import './App.scss';

import { useState } from 'react';

const data = [
  {
    question: 'Question 1',
    id: 1,
    answer: 'Answer one'
  },
  {
    question: 'Question 2',
    id: 2,
    answer: 'Answer two'
  },
  {
    question: 'Question 3',
    id: 3,
    answer: 'Answer three'
  },
  {
    question: 'Question 4',
    id: 4,
    answer: 'Answer four'
  },
  {
    question: 'Question 5',
    id: 5,
    answer: 'Answer five'
  }
]

function App() {

  const [selected, setSelected] = useState(null);

  const toggle = (i) => {
    if (selected == i) {
      return setSelected(null);
    }

    setSelected(i);
  }

  return (
  <div className="wrapper">
    <div className="accordion">
        {data.map((item, i) => (
      <div className="item" key={item.id}>
        <div className="title" onClick={() => toggle(i)}>
          <h2>{item.question}</h2>
          <span>{selected === i ? '-' : '+'}</span>
        </div>
        <div className={selected === i ? 'content.show' : 'content'}>{item.answer}</div>
      </div>
    ))} </div>
  </div>
)
}

export default App;