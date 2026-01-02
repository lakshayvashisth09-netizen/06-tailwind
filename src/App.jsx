import Section1 from "./components/section1/section1";
import Section2 from "./components/section2/section2";

const App = () => { 

  const user = [
    { img:'https://i.pinimg.com/736x/f1/4f/03/f14f03f6c46a68b72fee484225f15142.jpg',
       intro:'', 
       tag:'satisfied', 
      },
    { img:'https://i.pinimg.com/736x/3b/76/12/3b76128a86b136e7f4a231f88b349ebe.jpg',
       intro:'', 
       tag:'denm',},

    { img:'https://i.pinimg.com/474x/a1/b1/c2/a1b1c23d34cdfae63e2d62e883b50d47.jpg',
       intro:'', 
       tag:'freaky',},

        { img:'https://i.pinimg.com/736x/bc/4e/21/bc4e210c0bf749a6bb16e7f775432cff.jpg',
       intro:'', 
       tag:'better kuck next time',},

        { img:'https://i.pinimg.com/736x/8d/3c/90/8d3c90363484ce12afd449a7bb0c1300.jpg',
       intro:'', 
       tag:'relexed',},
  ]
  return (
  <div>
    <Section1 user={user} />
      <Section2 />
  </div>

  );
}

export default App;
