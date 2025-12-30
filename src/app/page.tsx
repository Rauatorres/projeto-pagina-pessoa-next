import { TbFileDownload, TbLambda } from "react-icons/tb";
import PageTitle from "../components/page/PageTitle";
import Habilidade from "../components/home/Habilidade";
import { IoLogoGithub, IoMdList } from "react-icons/io";
import { FaTableList } from "react-icons/fa6";
import { CgWebsite } from "react-icons/cg";
import { FaDatabase } from "react-icons/fa";
import { MdDataObject } from "react-icons/md";
import { SiMongodb, SiNestjs, SiNextdotjs, SiPhp, SiPostgresql, SiSpringboot } from "react-icons/si";
import Tecnologia from "../components/home/Tecnologia";
import { GrMysql } from "react-icons/gr";
import { RiTailwindCssFill } from "react-icons/ri";

export default function Home() {
  return (
    <>
      <section className="
        bg-[url(../../public/programacao_img.jpg)] bg-no-repeat bg-cover
        h-fit
      ">
        <div className="
          bg-black/85
          h-full
          px-20 py-25
        ">
          <h1 className="text-5xl">Olá, meu nome é Rauã Torres e eu sou um desenvolvedor Web FullStack!</h1>
          <button className="
            bg-neutral-100 text-neutral-900 
            cursor-pointer
            px-10
            py-4
            rounded-md
            mt-10
            text-xl
            flex items-center
            hover:text-black
            hover:bg-white
          ">baixar currículo (.pdf) <TbFileDownload className="text-2xl inline ml-2"/></button>
        </div>
      </section>
      <section className="flex">
        <article className="
          p-20
          w-[50%]
        ">
        <PageTitle title="Minhas Habilidades" />
          <ul className="my-20">
            <Habilidade icon={<IoMdList />} text="Programação estruturada" />
            <Habilidade icon={<FaTableList />} text="Programação orientada a objetos" />
            <Habilidade icon={<TbLambda />} text="Programação funcional" />
            <Habilidade icon={<CgWebsite />} text="UI/UX design básico" />
            <Habilidade icon={<FaDatabase />} text="Banco de dados SQL e NoSQL" />
            <Habilidade icon={<MdDataObject />} text="API Rest" />
          </ul>
        </article>
        <article className="
          bg-neutral-100 text-neutral-900
          w-[50%]
          p-20
        ">
          <PageTitle title="Tecnologias" />
          <ul className="my-20">
            <Tecnologia icon={<SiNextdotjs />} text="Next.Js" />
            <Tecnologia icon={<SiNestjs />} text="NestJS" />
            <Tecnologia icon={<SiSpringboot />} text="Java Spring Boot" />
            <Tecnologia icon={<RiTailwindCssFill />} text="Tailwind CSS" />
            <Tecnologia icon={<GrMysql />} text="MySQL" />
            <Tecnologia icon={<SiPostgresql />} text="PostgreSQL" />
            <Tecnologia icon={<SiMongodb />} text="MongoDB" />
            <Tecnologia icon={<SiPhp />} text="PHP" />
            <Tecnologia icon={<IoLogoGithub />} text="Github" />
          </ul>
        </article>
      </section>
    </>
  );
}
