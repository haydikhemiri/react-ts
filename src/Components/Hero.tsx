import React from 'react' 


interface HeroProps{
    isAdmin:boolean
    
}

const Hero : React.FC <HeroProps> = ({isAdmin}) => {
  return (
    <>
    <p className='text-xl bg-fuchsia-300 py-8 px-6 '>
        Hello {isAdmin ? "admin" :"user"}
    </p>
    </>
  )
}

export default Hero