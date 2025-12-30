type PageTitleProps = {
    title: string,
};

const PageTitle = ({ title }: PageTitleProps) => {
    return (
        <h2 className="
            my-7
            text-4xl
        ">{title}</h2>
    );
};

export default PageTitle
