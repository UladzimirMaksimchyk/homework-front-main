
type ButtonType={
    title: string
    onClick?: () => void
    onKeyDown?: () => void
}

export const Button1 = ({title,onClick,onKeyDown}:ButtonType) => {

    const onClickHandler=()=>{
        return {onClick}
    }

    return (
        <button onClick={onClickHandler} onKeyDown={onKeyDown}> {title}</button>
    );
};
