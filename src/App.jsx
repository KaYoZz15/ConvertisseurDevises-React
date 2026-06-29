import React from 'react';
import './App.css';

function App() {
  const calculate = () => {
    const amount = parseFloat(document.getElementById('amount').value);
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toCurrency = document.getElementById('toCurrency').value;
    const resultElement = document.getElementById('result');

    const rates = {
      EUR: 1,
      USD: 1.08,
      GBP: 0.85,
      CHF: 0.96,
    };

    if (Number.isNaN(amount) || amount < 0) {
      resultElement.textContent = 'Veuillez saisir un montant valide.';
      return;
    }

    const result = (amount / rates[fromCurrency]) * rates[toCurrency];
    resultElement.textContent = `Résultat : ${amount.toFixed(2)} ${fromCurrency} = ${result.toFixed(2)} ${toCurrency}`;
  };

  return (
    <main>
      <div className="converter">
        <h1>Convertisseur de devises</h1>

        <label htmlFor="amount">Montant à convertir</label>
        <input id="amount" type="number" min="0" step="0.01" placeholder="Exemple : 100" />

        <label htmlFor="fromCurrency">Devise de départ</label>
        <select id="fromCurrency" defaultValue="EUR">
          <option value="EUR">EUR - Euro</option>
          <option value="USD">USD - Dollar américain</option>
          <option value="GBP">GBP - Livre sterling</option>
          <option value="CHF">CHF - Franc suisse</option>
        </select>

        <label htmlFor="toCurrency">Devise d'arrivée</label>
        <select id="toCurrency" defaultValue="USD">
          <option value="EUR">EUR - Euro</option>
          <option value="USD">USD - Dollar américain</option>
          <option value="GBP">GBP - Livre sterling</option>
          <option value="CHF">CHF - Franc suisse</option>
        </select>

        <button onClick={calculate}>Convertir</button>
        <p id="result" className="result">Résultat :</p>
      </div>
    </main>
  );
}

export default App;
