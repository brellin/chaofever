import Link from 'next/link';

export default function NotFound() {
    return <>
        <p>That page wandered off like a Chao chasing a butterfly.</p>
        <p><Link href="/"><a>Head back home</a></Link> or pick a guide from the menu.</p>
    </>;
}
