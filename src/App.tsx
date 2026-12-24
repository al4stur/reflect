import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './chapters/Hero';
import { Observation } from './chapters/Observation';
import { Question } from './chapters/Question';
import { Reflection } from './chapters/Reflection';
import { Behind } from './chapters/Behind';
import { WhoFor } from './chapters/WhoFor';
import { Beyond } from './chapters/Beyond';
import { Privacy } from './chapters/Privacy';
import { Viability } from './chapters/Viability';
import { Journal } from './chapters/Journal';

// To add a chapter: create it in /chapters, add it to `chapters` in
// content/site.ts (so it appears in the index), then place it below.
export default function App() {
  return (
    <>
      <a href="#observation" className="skip">Skip to the first chapter</a>
      <Header />
      <main>
        <Hero />
        <Observation />
        <Question />
        <Reflection />
        <Behind />
        <WhoFor />
        <Beyond />
        <Privacy />
        <Viability />
        <Journal />
      </main>
      <Footer />
    </>
  );
}
