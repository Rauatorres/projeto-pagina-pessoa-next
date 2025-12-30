type Project = {
    title: string,
    img: string,
    src: string,
    github: string
    desc: string,
    technologies: string[]
};

const projectList: Project[] = [
    {
        title: "projeto1",
        img: "/projeto.jpg",
        src: "#",
        github: "#",
        desc: "descrição dmsakldmsaldkmasdklsa",
        technologies: [
            "html",
            "css",
            "javascript",
        ]
    },
    {
        title: "projeto2",
        img: "/projeto.jpg",
        src: "#",
        github: "#",
        desc: "descrição dmsakldmsaldkmasdklsa",
        technologies: [
            "html",
            "css",
            "javascript",
        ]
    },
    {
        title: "projeto3",
        img: "/projeto.jpg",
        src: "#",
        github: "#",
        desc: "descrição dmsakldmsaldkmasdklsa",
        technologies: [
            "html",
            "css",
            "javascript",
        ]
    },
]

export type { Project }

export default projectList