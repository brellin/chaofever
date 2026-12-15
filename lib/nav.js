// Single source of truth for site navigation, page titles and prev/next links.
export const navGroups = [
    {
        label: 'Site',
        tone: 'site',
        links: [
            { href: '/', title: 'Home' },
            { href: '/contact', title: 'Contact' },
        ],
    },
    {
        label: 'Tips & Tricks',
        tone: 'tips',
        links: [
            { href: '/tips/grades', title: 'Grades' },
            { href: '/tips/gardens', title: 'Gardens' },
            { href: '/tips/breeding', title: 'Breeding' },
            { href: '/tips/expressions', title: 'Expressions' },
            { href: '/tips/small-animals', title: 'Small Animals' },
            { href: '/tips/chao-items', title: 'Chao Items' },
            { href: '/tips/never-dos', title: 'Never-Dos' },
            { href: '/tips/kindergarten', title: 'Kindergarten' },
            { href: '/tips/competitions', title: 'Competitions' },
            { href: '/tips/evolution-and-death', title: 'Evolution & Death' },
            { href: '/tips/tiny-chao-garden', title: 'Tiny Chao Garden' },
            { href: '/tips/tricks', title: 'Tricks' },
        ],
    },
    {
        label: 'Hero Chao',
        tone: 'hero',
        links: [
            { href: '/hero/first', title: '1st Evolution' },
            { href: '/hero/second', title: '2nd Evolution' },
            { href: '/hero/chaos', title: 'Chaos Evolution' },
        ],
    },
    {
        label: 'Neutral Chao',
        tone: 'neutral',
        links: [
            { href: '/neutral/first', title: '1st Evolution' },
            { href: '/neutral/second', title: '2nd Evolution' },
            { href: '/neutral/chaos', title: 'Chaos Evolution' },
        ],
    },
    {
        label: 'Dark Chao',
        tone: 'dark',
        links: [
            { href: '/dark/first', title: '1st Evolution' },
            { href: '/dark/second', title: '2nd Evolution' },
            { href: '/dark/chaos', title: 'Chaos Evolution' },
        ],
    },
];

export const allPages = navGroups.flatMap(group =>
    group.links.map(link => ({ ...link, group: group.label, tone: group.tone }))
);

export function findPage(pathname) {
    const index = allPages.findIndex(page => page.href === pathname);
    if (index === -1) return { page: null, prev: null, next: null };
    return {
        page: allPages[index],
        prev: allPages[index - 1] || null,
        next: allPages[index + 1] || null,
    };
}
