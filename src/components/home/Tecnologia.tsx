type TecnologiaProps = {
    text: string,
    icon: React.ReactNode
};

const Tecnologia = ({ text, icon }: TecnologiaProps) => {
    return (
        <li className="
            my-10 
            text-xl
            bg-neutral-300
            w-fit
            px-8 py-5
            flex items-center
            rounded-md
        ">{icon} <span className="ml-3">{text}</span></li>
    );
};

export default Tecnologia
