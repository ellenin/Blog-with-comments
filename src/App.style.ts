import styled from "@emotion/styled";

export const PageWrapper = styled.div`
  max-width: 700px;
  margin: 0 auto;
  padding: 20px;
`;

export const FormCard = styled.div`
  margin-bottom: 20px;
  border: 1px solid #ccc;
  padding: 12px;
  border-radius: 8px;
  background-color: #fff;
`;

export const FormTitle = styled.h2`
  margin-top: 0;
  margin-bottom: 12px;
`;

export const Input = styled.input`
  font-family: inherit;
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 8px;
  padding: 6px;
  font-size: 1rem;
  border-radius: 4px;
  border: 1px solid #ccc;
`;

export const Textarea = styled.textarea`
  font-family: inherit;
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 8px;
  padding: 6px;
  min-height: 80px;
  font-size: 1rem;
  border-radius: 4px;
  border: 1px solid #ccc;
`;

export const Button = styled.button`
  padding: 8px 12px;
  font-size: 1rem;
  border-radius: 6px;
  border: 1px solid transparent;
  background-color: #1a1a1a;
  color: #fff;
  cursor: pointer;
  transition: border-color 0.25s;

  &:hover {
    border-color: #646cff;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
