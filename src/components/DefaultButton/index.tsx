type DefaultButtonProps = {
  children: string;
  action: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
} & React.ComponentProps<"button">;

export default function DefaultButton({
  children,
  action,
  ...props
}: DefaultButtonProps) {
    
  const HandleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    action(e);
  };

  return (
    <button onClick={(e) => HandleClick(e)} {...props}>
      {" "}
      {children}{" "}
    </button>
  );
}
