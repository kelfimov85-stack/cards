import "./App.css"
import { Card, type CardProps } from "./componets/ui/cards/card"
import { useState } from "react"

//фото для профиля
import avatar from './assets/avatar.webp'

//фото для ЯП
import csharpImg from './assets/Csharp.jpg'
import jsImg from './assets/js.jpg'
import bashImg from './assets/bash.jpg'
import htmlImg from './assets/html.jpg'

//фото для технологий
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

const languages: CardProps[] = [{id:0, title:'C#', imageUrl:csharpImg}, {id:1, title:'JS', imageUrl:jsImg}, {id:2, title:'Bash', imageUrl:bashImg}, {id:3, title:'HTML', imageUrl:htmlImg}] 

const technologies: CardProps[] = [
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
    const [isLanguagesOpen, setIsLanguagesOpen] = useState(true)
    const [isTechOpen, setIsTechOpen] = useState(true)

    return <div>
        <div>
        <Card title="Роман" bio="Практика по react" imageUrl={avatar} showLike={true}/>
        </div>
        <h1> Знаю такие языки как:{" "}
            <button onClick={() => setIsLanguagesOpen((prev) => !prev)}>
                {isLanguagesOpen ? "Скрыть" : "Показать"}
            </button>
        </h1>
        {isLanguagesOpen && (<div className="languages-list">
            {languages.map((lang) => (
                <Card
                key={lang.id}
                title={lang.title}
                imageUrl={lang.imageUrl}/>
            ))}
        </div>)}
        <h1>
            Хочу изучить:{" "}
            <button onClick={() => setIsTechOpen((prev) => !prev)}>
                {isTechOpen ? "Скрыть" : "Показать"}
            </button>
        </h1>
        {isTechOpen && (<div className="languages-list">
            {technologies.map((tech) => (
                <Card
                key={tech.id}
                title={tech.title}
                bio={tech.bio}
                imageUrl={tech.imageUrl}/>
            ))}
        </div>)}
    </div>
}
export default App