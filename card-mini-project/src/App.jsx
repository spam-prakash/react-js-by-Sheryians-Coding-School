import Card from './components/Card'

const App = () => {
  const data = [
    {
      pfp: 'https://i.pravatar.cc/150?img=12',
      name: 'Prakash Kumar',
      role: 'Full Stack Developer',
      tags: ['React.js', 'Node.js'],
      rating: 4.9,
      totalEarned: 12500,
      chargePerHour: 35
    },
    {
      pfp: 'https://i.pravatar.cc/150?img=33',
      name: 'Prince Sharma',
      role: 'Frontend Developer',
      tags: ['React.js', 'Tailwind CSS'],
      rating: 4.8,
      totalEarned: 9800,
      chargePerHour: 30
    },
    {
      pfp: 'https://i.pravatar.cc/150?img=47',
      name: 'Aarav Mehta',
      role: 'UI/UX Designer',
      tags: ['Figma', 'Prototyping'],
      rating: 4.7,
      totalEarned: 15200,
      chargePerHour: 40
    },
    {
      pfp: 'https://i.pravatar.cc/150?img=5',
      name: 'Riya Verma',
      role: 'Backend Developer',
      tags: ['Node.js', 'MongoDB'],
      rating: 4.9,
      totalEarned: 18700,
      chargePerHour: 45
    },
    {
      pfp: 'https://i.pravatar.cc/150?img=68',
      name: 'Aditya Singh',
      role: 'Mobile App Developer',
      tags: ['React Native', 'Firebase'],
      rating: 4.6,
      totalEarned: 7600,
      chargePerHour: 28
    },
    {
      pfp: 'https://i.pravatar.cc/150?img=44',
      name: 'Ananya Gupta',
      role: 'Graphic Designer',
      tags: ['Photoshop', 'Illustrator'],
      rating: 4.8,
      totalEarned: 11200,
      chargePerHour: 32
    },
    {
      pfp: 'https://i.pravatar.cc/150?img=59',
      name: 'Kabir Malhotra',
      role: 'Python Developer',
      tags: ['Python', 'Django'],
      rating: 4.7,
      totalEarned: 14300,
      chargePerHour: 38
    },
    {
      pfp: 'https://i.pravatar.cc/150?img=25',
      name: 'Sneha Kapoor',
      role: 'Data Analyst',
      tags: ['Python', 'Power BI'],
      rating: 4.9,
      totalEarned: 16400,
      chargePerHour: 42
    },
    {
      pfp: 'https://i.pravatar.cc/150?img=60',
      name: 'Rahul Khanna',
      role: 'DevOps Engineer',
      tags: ['Docker', 'AWS'],
      rating: 4.8,
      totalEarned: 22100,
      chargePerHour: 55
    },
    {
      pfp: 'https://i.pravatar.cc/150?img=32',
      name: 'Ishita Roy',
      role: 'Web Developer',
      tags: ['HTML/CSS', 'JavaScript'],
      rating: 4.5,
      totalEarned: 6200,
      chargePerHour: 25
    }
  ]

  return (
    <div className='parent'>
      {data.map((value, index) => (
        <Card key={index} image={value.pfp} name={value.name} role={value.role} tags={value.tags} rating={value.rating} totalEarned={value.totalEarned} chargePerHour={value.chargePerHour} />
      ))}
    </div>
  )
}

export default App
