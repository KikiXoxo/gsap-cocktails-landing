import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger, SplitText); // You only need to register the plugins you intend to use once in the entire project, so inside App.jsx is a good place to do it.

const App = () => {
  return (
    <div className='flex-center h-screen'>
      <h1 className='text-3xl text-indigo-300'>Hello, GSAP</h1>
    </div>
  );
};

export default App;
