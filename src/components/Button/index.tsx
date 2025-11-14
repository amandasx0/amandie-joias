type ButtonProps = {
  children: React.ReactNode
  variant?: 'contained' | 'outlined'
  onClick?: () => void
  shadow?: boolean
}

const Button = ({ children, variant = 'contained', onClick, shadow = false }: ButtonProps) =>  {
  const baseStyles = "w-full w-[20rem] px-8 py-2 rounded-lg text-sm transition-all duration-200 sm:text-lg sm:w-auto"

   const variants = {
    contained: `bg-primary-400 text-white hover:bg-primary-600 ${
      shadow ? "hover:shadow-[0_4px_10px_rgba(0,0,0,0.25)]" : ""
    }`,
    outlined:
      "border-2 border-primary-400 text-primary-400 hover:bg-primary-800 hover:text-white",
  }

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </button>
  )
}

export default Button;