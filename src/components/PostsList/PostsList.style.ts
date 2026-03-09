import styled from "@emotion/styled";

export const ListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  max-height: 500px;
  overflow-y: auto;

  scrollbar-width: thin;
  scrollbar-color: #959aff #f0f0f0;

  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-track {
    background: #f0f0f0;
    border-radius: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: #959aff;
    border-radius: 4px;
  }
`;

export const PostCard = styled.div`
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #ddd;
  background: #fff;
  cursor: pointer;

  h3 {
    margin: 0 0 6px;
    font-size: 16px;
  }

  p {
    margin: 0;
    font-size: 14px;
    opacity: 0.8;
  }

  &:hover {
    border-color: #aaa;
  }
`;
