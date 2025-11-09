import React from 'react'
import Card from './components/Card'

const App = () => {

  const jobs = [
  {
    logo: "https://logo.clearbit.com/google.com",
    company: "Google",
    datePosted: "Today",
    title: "Frontend Engineer",
    tag: "Full-time",
    tag2: "Junior level",
    payPerHourUSD: 55,
    location: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/amazon.com",
    company: "Amazon",
    datePosted: "2 days ago",
    title: "Backend Developer",
    tag: "Full-time",
    tag2: "Senior level",
    payPerHourUSD: 90,
    location: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/apple.com",
    company: "Apple",
    datePosted: "5 days ago",
    title: "iOS Developer",
    tag: "Part-time",
    tag2: "Junior level",
    payPerHourUSD: 45,
    location: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/meta.com",
    company: "Meta",
    datePosted: "1 week ago",
    title: "React Native Engineer",
    tag: "Full-time",
    tag2: "Senior level",
    payPerHourUSD: 95,
    location: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/microsoft.com",
    company: "Microsoft",
    datePosted: "2 weeks ago",
    title: "Full Stack Engineer",
    tag: "Full-time",
    tag2: "Mid/Senior level",
    payPerHourUSD: 85,
    location: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/netflix.com",
    company: "Netflix",
    datePosted: "3 days ago",
    title: "Data Engineer",
    tag: "Full-time",
    tag2: "Senior level",
    payPerHourUSD: 105,
    location: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/nvidia.com",
    company: "NVIDIA",
    datePosted: "4 days ago",
    title: "ML Engineer",
    tag: "Full-time",
    tag2: "Junior level",
    payPerHourUSD: 60,
    location: "Mumbai, India"
  },
  {
    logo: "data:image/png;base64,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",
    company: "Adobe",
    datePosted: "2 weeks ago",
    title: "UI Engineer",
    tag: "Part-time",
    tag2: "Senior level",
    payPerHourUSD: 80,
    location: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/salesforce.com",
    company: "Salesforce",
    datePosted: "Yesterday",
    title: "DevOps Engineer",
    tag: "Full-time",
    tag2: "Senior level",
    payPerHourUSD: 100,
    location: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/oracle.com",
    company: "Oracle",
    datePosted: "3 weeks ago",
    title: "Cloud Engineer",
    tag: "Full-time",
    tag2: "Junior level",
    payPerHourUSD: 50,
    location: "Mumbai, India"
  }
];

 console.log(jobs);
 
  return (
    <div className='parent'>
       {jobs.map(function(elem){
       
       return <Card company={elem.company} logo={elem.logo} date={elem.datePosted} title={elem.title} tag={elem.tag} tag2={elem.tag2} pay={elem.payPerHourUS} location={elem.location} />
       })} 
    </div>
  )
}

export default App
