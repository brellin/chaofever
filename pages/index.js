import Link from 'next/link';

const sections = [
    { href: '/tips/grades', tone: 'tips', title: 'Tips & Tricks', text: 'Grades, gardens, breeding, items and more.' },
    { href: '/hero/first', tone: 'hero', title: 'Hero Chao', text: 'Every Hero evolution, from first to Chaos.' },
    { href: '/neutral/first', tone: 'neutral', title: 'Neutral Chao', text: 'Every Neutral evolution, from first to Chaos.' },
    { href: '/dark/first', tone: 'dark', title: 'Dark Chao', text: 'Every Dark evolution, from first to Chaos.' },
];

function Home() {
    return <>
        <p>
            Chao Fever is your home for how to raise your chao. Some of you may ask "What are chao?"
        </p>

        <p>
            Chao are small life forms found in the Sonic Adventure games. This site will help you with chao
            raising in Sonic Adventure 2 Battle (Sa2b), which has the most extensive and best chao gardens out
            of all the games.
        </p>

        <p>
            Chao are not avaiable from the very start of the game. To unlock the chao garden, you must enter a
            level with the character that you want to play chao with. When you go through the level, you will
            find a sky blue box with the picture of a chao on the side on it. Break open the box and grab the
            key inside, and you can enter chao world. To do so, you must beat the level. You will then be
            warped into chao world, and will find two chao eggs waiting for you!
        </p>

        <p>
            Once you have done that, chao will be available in the stage select only to the characters you have
            aquired the chao key with, so be sure to get them all!
        </p>

        <p>
            To get them all, you must evolve them. I have a page up that is all about evolving them. It is under
            the "Tips & Tricks" section of the menu. If you are interested, check it out.
        </p>

        <div className="card-grid">
            { sections.map(s => <Link href={ s.href } key={ s.href }>
                <a className={ `card tone-${ s.tone }` }>
                    <span className="card-title">{ s.title }</span>
                    <span className="card-text">{ s.text }</span>
                </a>
            </Link>) }
        </div>
    </>;
}

export default Home;
