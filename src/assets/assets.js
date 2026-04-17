import { FaLaptopCode, FaLayerGroup, FaProjectDiagram } from "react-icons/fa";

import ProfileImg from '../assets/Profile.png'
import CodingImg from '../assets/Coding.png'
import CountryImg from '../assets/Country-img.jpeg'
import AgencyImg from '../assets/Agency-website-img.jpeg'
import SidcupImg from '../assets/Sidcup-golf-img.jpeg'


export const assets = {
    ProfileImg, CodingImg , CountryImg , AgencyImg , SidcupImg 
}

export const navMenu = ['Home', 'About', 'Skills', 'Work', 'Contact']

export const projectData = [
    {
        image: SidcupImg,
        title: 'Sidcup Golf ',
        description: 'Sidcup Family Golf is a Toptracer driving range and crazy golf venue in Sidcup, South East London.',
        tech: ['HTML', 'CSS', 'Javascript' , 'GSAP' , 'ScrollTrigger' , 'SwiperJS' ],
        liveWebsite : 'https://sidcup-golf-ui.netlify.app/',
        code : 'https://github.com/Kajal-1301/sidcup-golf'
    },
    {
        image: AgencyImg,
        title: 'Agency AI',
        description: 'Creating meaningful connections and turning big ideas into interactive digital experiences.',
        tech: ['React', 'Tailwindcss', 'Framer Motion'],
        liveWebsite : 'https://classy-chimera-82a0f7.netlify.app/',
        code : 'https://github.com/Kajal-1301/Agency-website'
    },
    {
        image: CountryImg,
        title: 'WorldAtlas',
        description: 'Discover the history, culture and beauty of every nation. Sort , search & filter through countries to find the details.',
        tech: ['React', 'Tailwindcss', 'Framer Motion' , 'Axios' , 'React Router DOM'],
        liveWebsite : 'https://dapper-haupia-36bc06.netlify.app/',
        code : 'https://github.com/Kajal-1301/country-website'
    }

]

export const skillsData = [
    {
        icon : FaLaptopCode,
        title: "Frontend",
        description: "Building the structure and behaviour of the web.",
        skills: [
            {
                icon:  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
                name: 'HTML'
            },
            {
                icon :  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg", 
                name : 'CSS' 
            },
            {
                icon : "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
                name : 'Javascript'
            }
        ]
    },
    {
        icon : FaLayerGroup,
        title: "Frameworks & Styling",
        description: "Creating responsive, beautiful and scalable interfaces.",
        skills: [
            {
                icon :  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
                name : 'React' 
          
            },
            {
                icon :  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
                name : 'Tailwind CSS' 
            },
            {
                icon : "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
                name : 'Bootstrap'
            },

        ]
    },
    {
        icon : FaProjectDiagram,
        title: "Tools & Platform",
        description: "Streamlining, development and collaboration.",
        skills: [
            {
                icon : "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
                name : 'Git'
            },
            {
                icon : "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",      
                name : 'Github'
            },
            {
                icon : "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
                name : 'VS Code'
            }
        ]   
    }
];




