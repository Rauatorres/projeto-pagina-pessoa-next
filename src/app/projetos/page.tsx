import projectList from "@/src/utils/projects";
import Project from "../../components/projetos/ProjectCard";
import PageTitle from "@/src/components/page/PageTitle";

const Projetos = () => {
    function showProjects(){
        return projectList.map((project, index) => {
            return (
                <Project
                    key={index}
                    title={project.title}
                    img={project.img}
                    src={project.src}
                    github={project.github}
                    desc={project.desc}
                    technologies={project.technologies}
                />
            )
        });
    }

    return (
        <section className="px-20 py-10">
            <PageTitle title="Projetos"/>
            <article className="my-20">
                {showProjects()}
            </article>
        </section>
    );
};

export default Projetos