type HabilidadeProps = {
    text: string,
    icon: React.ReactNode
};

const Habilidade = ({ text, icon }: HabilidadeProps) => {
    return (
        <li className="
            my-10 
            text-xl
            bg-neutral-950
            w-fit
            px-8 py-5
            flex items-center
            rounded-md
        ">{icon} <span className="ml-3">{text}</span></li>
    );
};

export default Habilidade
