import React from 'react'

import Section1 from './components/section-1/section1'

const App = () => {
  const users = [
  {
    idx: 1,
    img: 'https://randomuser.me/api/portraits/men/32.jpg',
    intro: 'I easily manage my daily expenses and savings using digital banking tools.',
    tag: 'Satisfied',
  },
  {
    idx: 2,
    img: 'https://randomuser.me/api/portraits/women/45.jpg',
    intro: 'Banking services are available to me, but they are often slow and inconvenient.',
    tag: 'Underserved',
  },
  {
    idx: 3,
    img: 'https://i.pravatar.cc/300?img=12',
    intro: 'I have limited access to formal financial services and mostly rely on cash.',
    tag: 'Underbanked',
  },
  {
    idx: 4,
    img: 'https://randomuser.me/api/portraits/men/76.jpg',
    intro: 'I actively use mobile apps to track spending, investments, and bills.',
    tag: 'Digitally Active',
  },
  {
    idx: 5,
    img: 'https://randomuser.me/api/portraits/women/68.jpg',
    intro: 'I struggle to get loans or credit due to lack of proper financial history.',
    tag: 'Credit Limited',
  },
  {
    idx: 6,
    img: 'https://i.pravatar.cc/300?img=33',
    intro: 'I prefer simple and transparent banking without complex procedures.',
    tag: 'Simplicity Seeker',
  },
  {
    idx: 7,
    img: 'https://randomuser.me/api/portraits/men/15.jpg',
    intro: 'I depend on informal savings methods instead of traditional banks.',
    tag: 'Unbanked',
  },
  {
    idx: 8,
    img: 'https://randomuser.me/api/portraits/women/21.jpg',
    intro: 'I want better financial education and tools to plan my future.',
    tag: 'Financial Learner',
  },
];

  return (
    <div >
      <Section1 users={users}></Section1>
      
    </div>
  )
}

export default App