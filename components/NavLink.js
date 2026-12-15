import Link from 'next/link';
import { useRouter } from 'next/router';

export default function NavLink({ href, className = '', children }) {
    const { pathname } = useRouter();
    const isActive = pathname === href;

    return <Link href={ href }>
        <a className={ `${ className }${ isActive ? ' active' : '' }` } aria-current={ isActive ? 'page' : undefined }>
            { children }
        </a>
    </Link>;
}
