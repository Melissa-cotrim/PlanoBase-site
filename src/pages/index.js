import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const funcionalidades = [
  {
    icon: '🎓',
    title: 'Perfil de estudante',
    description:
      'Cria e personaliza o teu perfil com as tuas informações académicas.',
  },
  {
    icon: '📚',
    title: 'Disciplinas e tópicos',
    description:
      'Regista disciplinas, docentes, ECTS e organiza os conteúdos de estudo.',
  },
  {
    icon: '📋',
    title: 'Gestão de tarefas',
    description:
      'Organiza trabalhos e avaliações, define prioridades e acompanha os teus prazos.',
  },
  {
    icon: '📅',
    title: 'Sessões de estudo',
    description:
      'Planeia sessões de estudo com datas, horários e duração estimada.',
  },
  {
    icon: '💾',
    title: 'Persistência de dados',
    description:
      'Guarda automaticamente as tuas informações em ficheiros JSON.',
  },
  {
    icon: '💻',
    title: 'Simples e acessível',
    description:
      'Utiliza uma aplicação de consola desenvolvida em Python, sem interfaces complexas.',
  },
];

function HomepageHeader() {
  return (
    <header className={styles.heroBanner}>
      <div className="container">
        <span className={styles.eyebrow}>
          O TEU COMPANHEIRO ACADÉMICO
        </span>

        <h1 className={styles.heroTitle}>
          Organiza os teus estudos.
          <br />
          <span>Planeia o teu sucesso.</span>
        </h1>

        <p className={styles.heroSubtitle}>
          Disciplinas, tarefas e sessões de estudo.
          Tudo num único lugar.
        </p>

        <div className={styles.buttons}>
          <Link
            className={styles.primaryButton}
            to="/docs/intro">
            Começar a utilizar
          </Link>

          <a
            className={styles.secondaryButton}
            href="#funcionalidades">
            Ver funcionalidades
          </a>
        </div>
      </div>
    </header>
  );
}

function Funcionalidades() {
  return (
    <section
      id="funcionalidades"
      className={styles.featuresSection}>

      <div className="container">
        <div className={styles.sectionHeader}>
          <h2>Tudo o que precisas para te organizar</h2>

          <p>
            Uma solução simples para gerir o teu percurso académico.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {funcionalidades.map((item) => (
            <article
              key={item.title}
              className={styles.featureCard}>

              <div className={styles.featureIcon}>
                {item.icon}
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SobreProjeto() {
  return (
    <section className={styles.aboutSection}>
      <div className="container">

        <div className={styles.aboutCard}>
          <h2>
            Desenvolvido por estudantes, para estudantes.
          </h2>

          <p>
            O PlanoBase é um projeto académico desenvolvido
            no âmbito da unidade curricular de Ambientes de
            Desenvolvimento Colaborativo, com o objetivo de
            facilitar o planeamento e a organização dos estudos.
          </p>

          <p className={styles.academicInfo}>
            Universidade do Algarve · CTeSP em Sistemas e
            Tecnologias de Informação · 2026/2027
          </p>

          <Link
            className={styles.primaryButton}
            href="https://github.com/Melissa-cotrim/PlanoBase">
            Consultar código-fonte
          </Link>
        </div>

      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Planeamento de Estudos"
      description="PlanoBase — Aplicação de planeamento e gestão de estudos.">

      <HomepageHeader />

      <main>
        <Funcionalidades />
        <SobreProjeto />
      </main>

    </Layout>
  );
}