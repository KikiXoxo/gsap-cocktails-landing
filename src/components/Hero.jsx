import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/all';

const Hero = () => {
  useGSAP(() => {
    const heroSplit = new SplitText('.title', { type: 'chars, words' });
    const paragraphSplit = new SplitText('.subtitle', { type: 'lines' });
    // ypou can use chars, words or lines for TextSplit

    heroSplit.chars.forEach(char => char.classList.add('text-gradient')); // could have just done this directly in classname below though, but this works too

    // Animate title
    gsap.from(heroSplit.chars, {
      yPercent: 100, // begins from 100% below its original height, and then slides up
      duration: 1.8, // total duration of animation
      ease: 'expo.out',
      stagger: 0.06, // delay time between each char's animation
    });

    // Animate subtitles
    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: 'expo.out',
      stagger: 0.06,
      delay: 1, // start animation 1s after page loads
    });
  }, []);

  return (
    <>
      <section id='hero' className='noisy'>
        <h1 className='title uppercase'>Daiquiri</h1>

        <img
          src='/images/hero-left-leaf.png'
          alt='left-leaf'
          className='left-leaf'
        />
        <img
          src='/images/hero-right-leaf.png'
          alt='right-leaf'
          className='right-leaf'
        />

        <div className='body'>
          <div className='content'>
            <div className='space-y-5 hidden md:block'>
              <p>Cool. Crisp. Classic.</p>
              <p className='subtitle'>
                Sip the Spirit <br /> of Summer
              </p>
            </div>

            <div className='view-cocktails'>
              <p className='subtitle'>
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes - designed to delight your
                senses.
              </p>
              <a href='#cocktails'>View Cocktails</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
