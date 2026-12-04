import Icone from '../Icone/Icone';
import './Hero.css';
import fotoErick from '../../assets/images/erick.png';

function Hero({ nome, cargo, resumo, cidade }) {
  return (
    <section className="hero" id="inicio">
      <div className="hero__linha section-wrap">
        {/* LADO ESQUERDO */}
        <div className="hero__content">
          <div className="availability">
            <span className="availability__dot" aria-hidden="true" />
            <span>EM BUSCA DE UM ESTÁGIO</span>
          </div>

          <h1 className="hero__titulo">
            {nome}
            <span>.</span>
          </h1>

          <p className="hero__role">
            <span className="role-line" aria-hidden="true" />
            {cargo}
          </p>

          <p className="hero__description">{resumo}</p>

          <div className="hero__actions">
            <a className="button button--primary" href="#projetos">
              Ver projetos
              <Icone nome="seta" tamanho={16} />
            </a>

            <a className="button button--outline" href="#contato">
              Falar comigo
            </a>
          </div>

          <p className="hero__location">
            <span className="location-pin" aria-hidden="true" />
            {cidade.toUpperCase()} — BA
          </p>
        </div>

        {/* LADO DIREITO — FOTO + HUD P3R */}
        <div className="hero__visual">
          <span className="hero__numero"></span>

          <div className="hero__foto-container">
            <div className="hero__orbita hero__orbita--externa" aria-hidden="true" />
            <div className="hero__orbita hero__orbita--interna" aria-hidden="true" />

            <div className="hero__foto-moldura">
              <img
                src={fotoErick}
                alt={`Fotografia de ${nome}`}
                className="hero__foto"
              />
            </div>

            <span className="hero__marcador" aria-hidden="true">+</span>
          </div>

          <span className="hero__identidade">
            PERSONAL PORTFOLIO — BRAZIL
          </span>

          <div className="hero__legenda">
            <span></span>
            <span>FOCUS / CREATE / EVOLVE</span>
          </div>
        </div>
      </div>

      <div className="hero__bottom-note section-wrap" aria-hidden="true">
        <span className="scroll-line" />
        <span>SCROLL</span>
      </div>
    </section>
  );
}

export default Hero;