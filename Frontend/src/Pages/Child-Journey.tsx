import BabyCareInput from "../Components/Baby-care-input";
import Nav from "../Components/Nav";
import Head from "../Components/HeadText";
function ChildJourney() {
  return (
    <>
      <Nav />
      <Head
        sText="Your Little One's Journey"
        head="Let's Grow Together"
        description="Every little milestone matters. Tell us a little about your child so we can personalize their growth, nutrition, and developmental journey."
      />
      <BabyCareInput />
    </>
  );
}

export default ChildJourney;
