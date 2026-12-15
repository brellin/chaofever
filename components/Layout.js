import { useEffect, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';

import NavLink from './NavLink';
import { navGroups, findPage } from '../lib/nav';
import banner from '../public/banner.jpg';

export default function Layout({ children }) {
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);
    const { page, prev, next } = findPage(router.pathname);
    const isHome = router.pathname === '/';
    const heading = page ? page.title : 'Page Not Found';
    const eyebrow = page && !isHome ? page.group : null;
    const docTitle = page && !isHome ? `${ eyebrow === 'Site' ? '' : `${ eyebrow }: ` }${ heading } · Chao Fever` : 'Chao Fever';

    // Close the mobile menu whenever the route changes.
    useEffect(() => {
        const close = () => setMenuOpen(false);
        router.events.on('routeChangeStart', close);
        return () => router.events.off('routeChangeStart', close);
    }, [router.events]);

    // Escape closes the menu; lock page scroll while it is open.
    useEffect(() => {
        if (!menuOpen) return undefined;
        const onKey = e => e.key === 'Escape' && setMenuOpen(false);
        document.addEventListener('keydown', onKey);
        document.body.classList.add('menu-open');
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.classList.remove('menu-open');
        };
    }, [menuOpen]);

    return <>
        <Head>
            <title>{ docTitle }</title>
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="theme-color" content="#0b0b2b" />
            <meta name="description" content="Chao Fever: guides for raising, evolving and caring for Chao in Sonic Adventure 2 Battle." />
            <meta name="keywords" content="Sonic, Chao, Chaos, Sega, Sonic Adventure, Sonic Adventure 2, Sonic Advance, Dreamcast, Gamecube, Tikal, Mooncow, Chaos Chao, Evolution, Evolutions Hero, Dark, Egg" />
        </Head>

        <a className="skip-link" href="#content">Skip to content</a>

        <header className="topbar">
            <div className="topbar-inner">
                <Link href="/"><a className="brand">Chao Fever</a></Link>
                <button
                    type="button"
                    className={ `menu-toggle${ menuOpen ? ' is-open' : '' }` }
                    aria-expanded={ menuOpen }
                    aria-controls="site-nav"
                    onClick={ () => setMenuOpen(open => !open) }
                >
                    <span className="menu-icon" aria-hidden="true"><span /><span /><span /></span>
                    <span className="menu-label">{ menuOpen ? 'Close' : 'Menu' }</span>
                </button>
            </div>
        </header>

        { isHome && <div className="hero">
            <div className="hero-banner">
                <Image src={ banner } alt="Chao Fever: Shadow, Chaos, Metal Sonic and Super Sonic" priority placeholder="blur" />
            </div>
        </div> }

        <div className="shell">
            <div className={ `nav-backdrop${ menuOpen ? ' is-open' : '' }` } onClick={ () => setMenuOpen(false) } aria-hidden="true" />

            <nav id="site-nav" className={ `sidebar${ menuOpen ? ' is-open' : '' }` } aria-label="Site">
                { navGroups.map(group => <div className={ `nav-group tone-${ group.tone }` } key={ group.label }>
                    <p className="nav-group-label">{ group.label }</p>
                    <ul>
                        { group.links.map(link => <li key={ link.href }>
                            <NavLink href={ link.href }>{ link.title }</NavLink>
                        </li>) }
                    </ul>
                </div>) }
            </nav>

            <main id="content" className={ `content${ page ? ` tone-${ page.tone }` : '' }` }>
                <header className="page-header">
                    { eyebrow && <p className="eyebrow">{ eyebrow }</p> }
                    <h1>{ isHome ? 'Welcome to Chao Fever' : heading }</h1>
                </header>

                <article className="prose">
                    { children }
                </article>

                { (prev || next) && <nav className="pager" aria-label="Previous and next page">
                    { prev ? <Link href={ prev.href }><a className="pager-link prev">
                        <span className="pager-dir">← Previous</span>
                        <span className="pager-title">{ prev.group !== 'Site' && prev.group !== page.group ? `${ prev.group }: ` : '' }{ prev.title }</span>
                    </a></Link> : <span /> }
                    { next && <Link href={ next.href }><a className="pager-link next">
                        <span className="pager-dir">Next →</span>
                        <span className="pager-title">{ next.group !== page.group ? `${ next.group }: ` : '' }{ next.title }</span>
                    </a></Link> }
                </nav> }
            </main>
        </div>

        <footer className="site-footer">
            <p suppressHydrationWarning>© 2007–{ new Date().getFullYear() } <a href="https://willumstead.com" target="_blank" rel="noopener noreferrer">Will Umstead</a></p>
            <p className="fineprint">A fan site. Sonic the Hedgehog and Chao are trademarks of SEGA.</p>
        </footer>
    </>;
}
