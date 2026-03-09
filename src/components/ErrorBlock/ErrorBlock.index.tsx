import { ErrorWrapper } from "./ErrorBlock.style";

interface ErrorBlockProps {
  message: string;
}

export function ErrorBlock({ message }: ErrorBlockProps) {
  return <ErrorWrapper>{message}</ErrorWrapper>;
}
