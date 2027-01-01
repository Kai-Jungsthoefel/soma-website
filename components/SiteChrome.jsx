'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Download, Github, Menu, Star, X } from 'lucide-react';
import { REPO_URL, formatStars, useGitHub } from '../lib/github';

// Short and for people new to CAD: guides solve a task (with video where there is one), Docs explains the app
const navigation = [
  ['Features', '/#features'],
  ['Guides', '/guides/'],
  ['Community', '/community/'],
  ['Docs', '/docs/'],
  ['Download', '/download/'],
];

function Logo() {
  return <Link href="/" className="brand" aria-label="SOMA home">
    <img src="/images/soma-mark.svg" width="26" height="26" alt=""/>
    <span>SOMA</span>
  </Link>;
}

export function StarsButton() {
  const { stars } = useGitHub();
  return <a className="button ghost stars" href={REPO_URL} target="_blank" rel="noreferrer">
    <Github size={16}/> GitHub
    {stars != null && <span className="stars-count"><Star size={13}/> {formatStars(stars)}</span>}
  </a>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="wrap header-inner">
      <Logo/>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
        {/* Ohne Vorladen: der statische Export von Next 16 legt die Vorlade-Dateien unter anderem Namen ab (404) */}
        {navigation.map(([label, href]) => <Link key={href} href={href} prefetch={false} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <StarsButton/>
        <Link className="button primary small" href="/download/" prefetch={false}><Download size={15}/> Download</Link>
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="wrap footer-inner">
      <div>
        <Logo/>
        <p>Design real 3D parts by describing them. Free and open source under GPL-3.0.</p>
        <p className="credit">Thanks to Maiths for helping create this site.</p>
        {/* Bild liegt auf der Seite selbst: keine Anfrage an Dritte (siehe Datenschutzerklärung) */}
        <a className="badge" href="https://www.opensourcealternatives.to"><img src="/images/badge-osa.svg" alt="As seen on Open Source Alternatives" width="270" height="20"/></a>
      </div>
      <div className="footer-links">
        <div><h3>Product</h3><Link href="/#features">Features</Link><Link href="/models/" prefetch={false}>Example models</Link><Link href="/download/" prefetch={false}>Download</Link></div>
        <div><h3>Learn</h3><Link href="/guides/" prefetch={false}>Guides</Link><Link href="/docs/" prefetch={false}>User guide</Link><Link href="/#faq">Questions</Link><Link href="/guides/claude-3d-builds-alternative/" prefetch={false}>SOMA vs. Claude 3D Builds</Link></div>
        <div><h3>Community</h3><Link href="/community/" prefetch={false}>Projects</Link><a href={`${REPO_URL}/discussions`}>Discussions</a><a href={`${REPO_URL}/issues/new/choose`}>Report an issue</a></div>
        <div><h3>Project</h3><a href={REPO_URL}>Source code</a><a href={`${REPO_URL}/releases`}>Releases</a><a href={`${REPO_URL}/blob/main/CHANGELOG.md`}>Changelog</a></div>
        <div><h3>Legal</h3><Link href="/imprint/" prefetch={false}>Imprint</Link><Link href="/privacy/" prefetch={false}>Privacy</Link></div>
      </div>
    </div>
  </footer>;
}
