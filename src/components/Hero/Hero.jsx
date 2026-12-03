
import Icone from '../Icone/Icone';
import './Hero.css';

import fotoErick from '../../assets/images/erick.png';
console.log("Imagem do Erick:", fotoErick);

function Hero({ nome, cargo, resumo, cidade }) {
    console.log("Imagem do Erick:", fotoErick);

    return (
            <section className="hero section-wrap" id="inicio">
                <div className="container hero__linha">

                {/* LADO ESQUERDO */}
                <div className="hero__texto">
                    <p>Em busca de um estágio</p>

                    <h1>
                        {nome}
                        <span>.</span>
                    </h1>

                    <p className="hero__cargo">{cargo}</p>
                    <p className="hero__resumo">{resumo}</p>

                    <div className="hero_acoes">
                        <a className="botao botao--primario" href="#projetos">
                            Ver projetos
                            <Icone nome="seta" tamanho={18} />
                        </a>

                        <a className="botao botao--contorno" href="#contato">
                            Falar comigo
                        </a>
                    </div>

                    <p className="hero__cidade">{cidade}</p>
                </div>

                {/* LADO DIREITO: FOTO DE PERFIL */}
                <div className="hero__visual">

                    <span className="hero__numero">P3 / 01</span>

                    <div className="hero__foto-container">
                        <div className="hero__orbita"></div>

                            <div className="hero__foto-moldura">
                                <img
                                    src={fotoErick}
                                    alt={`Fotografia de ${nome}`}
                                    className="hero__foto"
                                />
                            </div>

                        <span className="hero__marcador">+</span>
                    </div>

                    <span className="hero__identidade">
                        PERSONAL PORTFOLIO — BRAZIL
                    </span>

                    <span className="hero__legenda">
                        01 &nbsp; FOCUS / CREATE / EVOLVE
                    </span>

                </div>
            </div>
        </section>
    );
}

export default Hero;
