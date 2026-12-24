import { useState } from 'react';
import { collections, links, pieces } from '../content.js';
import { Icon, Rose } from './Icons.jsx';

const deliveryPeriods = ['Manhã', 'Tarde', 'A combinar'];

function todayInMaputo() {
  const date = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Maputo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return date.format(new Date());
}

function formatDate(date) {
  return date.split('-').reverse().join('/');
}

export function OrderForm({ request, setRequest }) {
  const [dedication, setDedication] = useState('');
  const isOrder = request.mode === 'order';

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key) => String(data.get(key) ?? '').trim();
    const choice = pieces.find((piece) => piece.id === request.choice)?.title
      ?? collections.find((entry) => entry.id === request.choice)?.option
      ?? 'Gostaria de ajuda para escolher';

    const lines = [
      'Olá, Sweet Flowers!',
      isOrder ? 'Gostaria de fazer uma encomenda.' : 'Gostaria de saber o preço e a disponibilidade.',
      '',
      `Nome: ${value('name')}`,
      `Criação: ${choice}`,
    ];

    if (isOrder) {
      lines.push(
        `Data pretendida: ${formatDate(value('date'))}`,
        `Período: ${value('period')}`,
        `Morada ou referência: ${value('address')}`,
      );
      if (dedication.trim()) lines.push(`Mensagem para o cartão: ${dedication.trim()}`);
    }

    if (value('notes')) lines.push(`Observações: ${value('notes')}`);

    window.open(`${links.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <section className="order-section" id="encomendar" aria-labelledby="order-heading">
      <div className="wrap order-grid">
        <div className="order-intro" data-reveal>
          <span className="eyebrow">Encomendas & consultas</span>
          <h2 id="order-heading" tabIndex={-1}>Vamos criar algo <em>especial?</em></h2>
          <p>Conte-nos para quem são as flores e quando gostaria de as entregar. Combinamos os detalhes consigo pelo WhatsApp.</p>
          <a className="order-phone" href={links.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={21} /> {links.telephone} <Icon name="diagonal" size={13} /></a>

          <div className="paper-card" hidden={!isOrder}>
            <Rose className="card-rose" />
            <span className="eyebrow">O seu cartão</span>
            <p>{dedication.trim() || 'Uma pequena nota, para um grande gesto.'}</p>
            <span className="card-brand">Sweet Flowers</span>
          </div>
        </div>

        <form className="order-form" onSubmit={submit} aria-labelledby="order-heading" data-reveal>
          <fieldset className="mode-switch">
            <legend className="sr-only">Tipo de pedido</legend>
            <label><input type="radio" name="mode" checked={isOrder} onChange={() => setRequest({ ...request, mode: 'order' })} /><span>Quero encomendar</span></label>
            <label><input type="radio" name="mode" checked={!isOrder} onChange={() => setRequest({ ...request, mode: 'price' })} /><span>Saber o preço</span></label>
          </fieldset>

          <div className="form-fields">
            <label>O seu nome <input name="name" autoComplete="name" maxLength={80} placeholder="Como podemos chamar-lhe?" required pattern=".*\S.*" /></label>
            <label>Criação ou categoria
              <select name="choice" value={request.choice} onChange={(event) => setRequest({ ...request, choice: event.target.value })} required>
                <option value="" disabled>Selecione uma opção</option>
                <option value="ajuda">Quero ajuda para escolher</option>
                <optgroup label="Categorias">
                  {collections.map((entry) => <option key={entry.id} value={entry.id}>{entry.option}</option>)}
                </optgroup>
                <optgroup label="Criações">
                  {pieces.map((piece) => <option key={piece.id} value={piece.id}>{piece.title}</option>)}
                </optgroup>
              </select>
            </label>

            <fieldset className="delivery-fields" disabled={!isOrder} hidden={!isOrder}>
              <legend className="sr-only">Detalhes da entrega</legend>
              <label>Data pretendida <input name="date" type="date" min={todayInMaputo()} required /></label>
              <label>Período
                <select name="period" defaultValue="" required>
                  <option value="" disabled>Selecione o período</option>
                  {deliveryPeriods.map((period) => <option key={period}>{period}</option>)}
                </select>
              </label>
              <label className="full-field">Bairro, morada ou referência <input name="address" autoComplete="street-address" maxLength={170} placeholder="Ex. Polana, perto do Jardim dos Namorados" required pattern=".*\S.*" /></label>
              <label className="full-field">Mensagem para o cartão <small>Opcional</small>
                <textarea name="dedication" rows="2" maxLength={200} placeholder="Escreva a sua dedicatória" value={dedication} onChange={(event) => setDedication(event.target.value)} />
              </label>
            </fieldset>

            <label className="full-field">Observações <small>Opcional</small>
              <textarea name="notes" rows="2" maxLength={300} placeholder="Cores, ocasião ou outros detalhes" />
            </label>
          </div>

          <button className="button button-green form-submit" type="submit"><Icon name="whatsapp" size={21} /> Continuar no WhatsApp <Icon name="arrow" size={17} /></button>
          <p className="form-note">A mensagem abre no WhatsApp para rever e enviar.</p>
        </form>
      </div>
    </section>
  );
}
