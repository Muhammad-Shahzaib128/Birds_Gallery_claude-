import { useState } from 'react';
import { BIRDS } from '../data/birds.js';
import { STATUS } from '../data/constants.js';
import { getBird } from '../utils/birds.js';

const ROWS = [
  ['Lifespan', 'life'],
  ['Length', 'len'],
  ['Wingspan', 'wing'],
  ['Weight', 'wt'],
  ['Habitat', 'hab'],
  ['Diet', 'diet'],
  ['Status', 'st'],
];

export default function Compare() {
  const [picks, setPicks] = useState([BIRDS[0].id, BIRDS[1].id, '']);

  const setPick = (index, value) =>
    setPicks((current) => current.map((item, i) => (i === index ? value : item)));

  const selected = [...new Set(picks.filter(Boolean))].map(getBird).filter(Boolean);

  return (
    <section>
      <h2>Compare birds</h2>
      <p>Choose two or three.</p>
      <div className="bar">
        {picks.map((value, index) => (
          <select
            key={index}
            aria-label={'Bird ' + (index + 1)}
            value={value}
            onChange={(event) => setPick(index, event.target.value)}
          >
            <option value="">{index < 2 ? 'Choose a bird' : 'Optional third'}</option>
            {BIRDS.map((bird) => (
              <option key={bird.id} value={bird.id}>
                {bird.name}
              </option>
            ))}
          </select>
        ))}
      </div>
      <div className="wrap">
        {selected.length < 2 ? (
          <p>Choose at least two different birds.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th></th>
                {selected.map((bird) => (
                  <th key={bird.id}>{bird.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, key]) => (
                <tr key={key}>
                  <th>{label}</th>
                  {selected.map((bird) => (
                    <td key={bird.id}>{key === 'st' ? STATUS[bird.st] : bird[key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
