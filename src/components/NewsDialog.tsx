import { useEffect, useRef } from 'react';
import { COUNTRIES, LEVELS } from '../data/countries';
import Icon from './Icon';

/** Troque este id sempre que houver um aviso novo: quem já viu o antigo vê o novo uma vez. */
export const NEWS_ID = 'nivel-7-bandeiras-dificeis';

type Props = {
  onClose: () => void;
};

/** Aviso de atualização mostrado na tela inicial. */
export default function NewsDialog({ onClose }: Props) {
  const okRef = useRef<HTMLButtonElement>(null);
  const lastLevel = LEVELS[LEVELS.length - 1];

  useEffect(() => {
    okRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="news-card">
        <span className="news-tag">Atualização</span>
        <h2 id="news-title" className="news-title">
          <span aria-hidden="true">🎉</span> Novidades no jogo!
        </h2>

        <ul className="news-list">
          <li>
            <span className="news-icon" aria-hidden="true">{lastLevel.emoji}</span>
            <span>
              <strong>
                Nível {lastLevel.id} novo: {lastLevel.title}!
              </strong>
              Bandeiras quase iguais, como Catar e Bahrein. Será que você consegue?
            </span>
          </li>
          <li>
            <span className="news-icon" aria-hidden="true">🧩</span>
            <span>
              <strong>Bandeiras mais difíceis em todos os níveis</strong>
              Até no Nível 1 tem surpresas, como o Equador e Cabo Verde.
            </span>
          </li>
          <li>
            <span className="news-icon" aria-hidden="true">🌍</span>
            <span>
              <strong>Agora são {COUNTRIES.length} países</strong>
              Muitas figurinhas novas para completar o álbum!
            </span>
          </li>
        </ul>

        <button ref={okRef} type="button" className="btn3d btn-news-ok" onClick={onClose}>
          Legal, vamos lá!
          <Icon name="arrow-right" />
        </button>
      </div>
    </div>
  );
}
