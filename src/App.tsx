import "./App.css"
import { ProfileCard } from "./componets/ui/cards/profileCard"
import { LanguageCard, type LanguageCardProps } from "./componets/ui/cards/languageCard"

import csharpImg from './assets/Csharp.jpg'
import jsImg from './assets/js.jpg'
import bashImg from './assets/bash.jpg'
import htmlImg from './assets/html.jpg'

import bsd from './assets/bsd.webp'
import cpp from './assets/cpp.jpg'
import devops from './assets/devops.jpg'
import docker from './assets/docker.jpg'
import lfs from './assets/lfs.jpg'
import node from './assets/node.jpg'
import react from './assets/react.jpg'
import go from './assets/go.jpg'
import raspberry from './assets/raspberry.jpg'
import blender from './assets/blender.jpg'

const languages: LanguageCardProps[] = [{id:0, title:'C#', imageUrl:csharpImg}, {id:1, title:'JS', imageUrl:jsImg}, {id:2, title:'Bash', imageUrl:bashImg}, {id:3, title:'HTML', imageUrl:htmlImg}] 

const technologies: LanguageCardProps[] = [
  { id: 0, title: 'BSD', imageUrl: bsd, bio: 'семейство операционных систем' },
  { id: 1, title: 'C++', imageUrl: cpp, bio: 'язык системного программирования' },
  { id: 2, title: 'DevOps', imageUrl: devops, bio: 'методология разработки и администрирования' },
  { id: 3, title: 'Docker', imageUrl: docker, bio: 'платформа для контейнеризации' },
  { id: 4, title: 'LFS', imageUrl: lfs, bio: 'сборка Linux с нуля' },
  { id: 5, title: 'Node.js', imageUrl: node, bio: 'среда выполнения JavaScript' },
  { id: 6, title: 'React', imageUrl: react, bio: 'библиотека для создания интерфейсов' },
  { id: 7, title: 'Go', imageUrl: go, bio: 'компилируемый язык программирования' },
  { id: 8, title: 'Raspberry Pi', imageUrl: raspberry, bio: 'одноплатный микрокомпьютер' },
  { id: 9, title: 'Blender', imageUrl: blender, bio: 'приложение для создания 3D-моделей' },
];


function App(){
    return <div>
        <div>
        <ProfileCard/>
        </div>
        <h1> Знаю такие языки как:</h1>
        <div className="languages-list">
            {languages.map((lang) => (
                <LanguageCard
                key={lang.id}
                title={lang.title}
                imageUrl={lang.imageUrl}/>
            ))}
        </div>
        <h1>Хочу изучить:</h1>
        <div className="languages-list">
            {technologies.map((tech) => (
                <LanguageCard
                key={tech.id}
                title={tech.title}
                bio={tech.bio}
                imageUrl={tech.imageUrl}/>
            ))}
        </div>
    </div>
}
export default App