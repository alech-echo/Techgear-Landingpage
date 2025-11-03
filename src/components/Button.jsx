
function Button({ children, type, onClick, className}) {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`${className} flex items-center justify-center text-primary hover:text-white hover:cursor-pointer border-[1.5px] border-primary hover:bg-primary focus:ring-[0.5px] focus:outline-none focus:ring-blue-300 rounded-sm text-sm px-8 py-3 text-center transition-all ease-in-out duration-300 `}
        >
            {children}
        </button>
    )
}

export default Button