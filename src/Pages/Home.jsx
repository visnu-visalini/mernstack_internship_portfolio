import React from 'react'
import SplitText from './SplitText/SplitText';

const Home = () => {
  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };
  
  return (
  
    <div className='bg-amber-100 text-emerald-800 py-auto min-h-screen flex flex-col'>
      <SplitText
  text="VISNU VISALINI K K"
  className="text-2xl font-semibold text-center mt-25"
  delay={100}
  duration={0.6}
  ease="power3.out"
  splitType="chars"
  from={{ opacity: 0, y: 40 }}
  to={{ opacity: 1, y: 0 }}
  threshold={0.1}
  rootMargin="-100px"
  textAlign="center"
  onLetterAnimationComplete={handleAnimationComplete}
/>
      <div className='px-auto height-screen max-w-5xl mx-auto'>
        <><br /></>
        <><br /></>
        <h1 className='text-4xl font-bold text-black'>Welcome to My Portfolio</h1>
        <><br /></>
         <><br /></>
          <img src="https://media.licdn.com/dms/image/v2/D4D03AQGQEVL7lYqXRg/profile-displayphoto-crop_800_800/B4DZlI04OnIgAI-/0/1757863451788?e=1766620800&v=beta&t=EtD2CJDiQPw0ZIOAXOHC42DIX9p7kcXZxZS6xBPzHbU" alt="Portfolio" className='rounded-lg shadow-lg' />
            <p className='mt-4 text-lg'>Hi, I’m Visnu Visalini K K, a passionate and motivated Computer Science Engineering student currently entering my second year. I love exploring new technologies, building real-world projects, and improving my problem-solving skills.

I’ve worked on projects like a Smart Traffic Management System, a wheeze-detection wearable device, and a mini e-commerce platform. I’m also learning C++, Java, and data structures and algorithms to prepare myself for placements in good product-based companies.

I enjoy creating clean and attractive web interfaces, experimenting with new ideas, and consistently building my skills through platforms like LeetCode and HackerRank. With dedication and curiosity, I’m working towards becoming a strong and confident software developer.</p>
            <><br /></>
            <><br /></>

          <h2 className='text-3xl font-bold'>My Skills</h2>
         <div class="grid grid-cols-1 gap-5 bg-amber-300 text-center bold emerald-800 mt-6 p-4 rounded-lg">
           <ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>Javascript</li>
  </ul>
</div>
<><br /></>
  
        <div className='mt-6'>
        </div>
        <div className='mt-6'>
          <h2 className='text-3xl font-bold'>My Projects</h2>
           <div className="flex flex-col ...  bg-amber-300 text-center bold text-black mt-3 p-4 rounded-lg">
            <ul>
  <li>AEROPULSE - breathe safely</li>
  <li>Smart Traffic Management System (for emergency vehicles)</li>
  <li>smart Code Analyzer</li>
  </ul>
</div>
        </div>
        
<><br /></>
<><br /></>
<><br /></>

      </div>
    </div>
  )
}

export default Home