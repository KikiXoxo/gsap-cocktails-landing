import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';
import Navbar from './components/Navbar';

gsap.registerPlugin(ScrollTrigger, SplitText); // You only need to register the plugins you intend to use once in the entire project, so inside App.jsx is a good place to do it.

const App = () => {
  return (
    <main>
      <Navbar />
    </main>
  );
};

export default App;
