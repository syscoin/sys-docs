import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {PageMetadata} from '@docusaurus/theme-common';
import styles from './index.module.css';

const guides = [
  {
    title: 'Understand Syscoin',
    description: 'Follow one payment from the first receipt to a final record.',
    href: '/docs/intro/nutshell',
  },
  {
    title: 'Choose where to build',
    description: 'Compare a native payment, a contract on NEVM and an application on zkSYS.',
    href: '/docs/intro/syscoin-what',
  },
  {
    title: 'Run a node',
    description: 'Find Core releases, network settings, and the NEVM client setup.',
    href: '/docs/guides/overview',
  },
  {
    title: 'Build on NEVM',
    description: 'Connect a wallet, call JSON-RPC, or deploy a Solidity contract.',
    href: '/docs/reference/nevm',
  },
  {
    title: 'Build with Core',
    description: 'Read a block and transaction from a terminal, then query your own node.',
    href: '/docs/reference/overview#read-a-syscoin-block-from-a-terminal',
  },
  {
    title: 'Try zkSYS Genesis testnet',
    description: 'Get test gas and read a receipt. Learn what else you need to check settlement on NEVM.',
    href: '/docs/reference/zksys#start-on-zksys-genesis',
  },
];

export default function Home() {
  return (
    <Layout title="Syscoin documentation" description="Architecture, node operation, and application development for Syscoin Core, NEVM, and zkSYS.">
      <PageMetadata image="/img/social/syscoin-foundations.jpg" />
      <main className={styles.home}>
        <header className={styles.hero}>
          <div className={styles.heroText}>
            <h1>Syscoin documentation</h1>
            <p>Syscoin is a blockchain for payments and smart contracts. Bitcoin miners can secure it with the same work they use to mine Bitcoin. Syscoin nodes check every block against their own rules.</p>
            <div className={styles.actions}>
              <Link className={`${styles.action} ${styles.primary}`} to="/docs/architecture/overview">See the architecture</Link>
              <Link className={styles.action} to="/docs/reference/overview">Developer reference</Link>
            </div>
            <p className={styles.status}><Link to="/docs/architecture/zksys">How zkSYS scales execution</Link><Link to="/docs/intro/status">Network status</Link></p>
          </div>
          <figure className={styles.map} aria-label="How Bitcoin mining, Syscoin Core, and NEVM relate">
            <div className={styles.mining}>
              <strong><Link to="/docs/architecture/core#what-bitcoin-merge-mining-contributes">Bitcoin mining pools</Link></strong>
              <span>Participating pools reuse SHA-256 work</span>
            </div>
            <div className={styles.miningLink} aria-hidden="true" />
            <div className={styles.mainnet}>
              <div className={styles.mapTitle}>Syscoin mainnet</div>
              <div className={styles.layers}>
                <div className={styles.layer}>
                  <Link to="/docs/architecture/core">Core</Link>
                  <span>Payments, data publication and finality</span>
                </div>
                <div className={styles.blockLink}><span>Linked blocks</span></div>
                <div className={styles.layer}>
                  <Link to="/docs/tech/nevm">NEVM</Link>
                  <span>Ethereum-compatible contracts</span>
                </div>
              </div>
            </div>
          </figure>
        </header>
        <section className={styles.reading} aria-labelledby="docs-topics">
          <h2 id="docs-topics">Start here</h2>
          <div className={styles.routes}>
            {guides.map(({title, description, href}) => (
              <Link to={href} className={styles.card} key={href}>
                <h3>{title} <span aria-hidden="true">→</span></h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
