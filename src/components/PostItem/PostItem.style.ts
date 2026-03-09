import styled from "@emotion/styled";

export const Card = styled.div`
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #ddd;
  background: #fff;

  word-break: break-word;
  overflow-wrap: anywhere;
`;

export const Title = styled.h3`
  margin: 0 0 6px;
  font-size: 16px;
`;

export const Body = styled.p`
  margin: 0 0 12px;
  font-size: 14px;
  opacity: 0.85;
`;

export const ButtonsRow = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
`;

export const Button = styled.button`
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid #ccc;
  background: white;
  cursor: pointer;

  &:hover {
    border-color: #888;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

export const CommentsBlock = styled.div`
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  transition:
    max-height 0.3s ease,
    opacity 0.3s ease;
  margin-top: 8px;

  &.expanded {
    max-height: 1000px;
    opacity: 1;
  }
`;

export const CommentItem = styled.div`
  padding: 10px 0;
  border-bottom: 1px solid #f1f1f1;

  &:last-child {
    border-bottom: none;
  }

  b {
    display: block;
    margin-bottom: 4px;
    font-size: 13px;
  }

  p {
    margin: 0;
    font-size: 13px;
    opacity: 0.85;
  }
`;
