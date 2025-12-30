

import TextInput from "@/src/components/contato/TextInput";
import SingleLineTextInput from "@/src/components/form/SingleLineTextInput";
import TextAreaInput from "@/src/components/form/TextAreaInput";
import PageTitle from "@/src/components/page/PageTitle";
import Form from 'next/form';

const Contato = () => {
    return (
        <section className="px-20 py-10">
            <PageTitle title={"Contato"} />
            <Form className="
                bg-neutral-950
                w-[37vw]
                p-15
                rounded-xl
                my-20
            " action={"/contato"}>
                <SingleLineTextInput type="text" name="nome" title="Nome" placeholder="Digite seu nome..." />
                <SingleLineTextInput type="email" name="email" title="E-mail" placeholder="Ex: email@exemplo.com" />
                <TextAreaInput name={"message"} title={"Mensagem"}  />
                <button className="
                    bg-white
                    text-black text-lg font-medium
                    block
                    w-full
                    py-3
                    rounded-sm
                    cursor-pointer
                " type="submit">Enviar</button>
            </Form>
        </section>
    );
};

export default Contato