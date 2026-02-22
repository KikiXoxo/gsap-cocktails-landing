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

    // Animate leaf images
    gsap
      .timeline({
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true, // the animation progress will be directly tied to the scrollbar position, which makes it seem more natural. eg if you scroll very quickly, so is the speed of the animation. if you stop scrolling, animation freezes. if you scroll back up, animation reverses. WIth this, animation is not time-based anymore, it is tied to the scrollbar instead.
        },
      })
      .to('.right-leaf', { y: 250 }, 0)
      .to('.left-leaf', { y: -250 }, 0);
    // this 3rd parameter is only present because we are using to() inside a timeline, and it signifies when in the timeline the animation should start. In this case, it means start the animation at 'time = 0' of the timeline. We added this because we wanted both animations to happen at the same time at the start.
    // If we removed that 3rd parameter from both however, then both animtions would happen sequentially, ie left leaf's animation would only begin after right leaf's own ended
    // You can override timing in various ways in a timeline like we did above eg '+=1' ie start 1s after previous. '-=0.5' ie overlap by 0.5s. '<' ie start at the same time as previous. '>' ie start after previous finishes, you usually don't have to explicitly add this as a timeline is usually sequential in nature by default

    // Cleanup function to revert SplitText changes when component unmounts. This is important for SplitText specifically, to prevent memory leaks and ensure that the DOM is not left in an altered state if the component is removed from the page.
    return () => {
      heroSplit.revert();
      paragraphSplit.revert();
    };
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
