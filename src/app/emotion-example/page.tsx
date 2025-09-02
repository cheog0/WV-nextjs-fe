import { css } from '@emotion/react';
import styled from '@emotion/styled';

// styled-components 방식
const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  background-color: #f8f9fa;
  border-radius: 8px;
`;

const Title = styled.h1`
  color: #333;
  font-size: 2rem;
  margin-bottom: 1rem;
  text-align: center;
`;

const Button = styled.button`
  background-color: #0070f3;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #0051cc;
  }
`;

const Card = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
`;

// css prop 방식
const highlightStyle = css`
  background-color: #fff3cd;
  border: 1px solid #ffeaa7;
  padding: 1rem;
  border-radius: 4px;
  margin: 1rem 0;
`;

const gridStyle = css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
`;

export default function EmotionExample() {
  return (
    <Container>
      <Title>Emotion 사용 예시</Title>

      <div css={highlightStyle}>
        <h3>Emotion의 두 가지 사용법</h3>
        <p>1. styled-components 방식 (styled)</p>
        <p>2. css prop 방식 (css)</p>
      </div>

      <div css={gridStyle}>
        <Card>
          <h3>styled-components</h3>
          <p>컴포넌트를 스타일과 함께 정의합니다.</p>
          <Button>스타일된 버튼</Button>
        </Card>

        <Card>
          <h3>css prop</h3>
          <p>기존 요소에 스타일을 적용합니다.</p>
          <button
            css={css`
              background-color: #28a745;
              color: white;
              border: none;
              padding: 0.75rem 1.5rem;
              border-radius: 6px;
              cursor: pointer;
              font-weight: 500;
              transition: background-color 0.2s ease;

              &:hover {
                background-color: #218838;
              }
            `}
          >
            인라인 스타일 버튼
          </button>
        </Card>
      </div>

      <div
        css={css`
          background-color: #e9ecef;
          padding: 1rem;
          border-radius: 4px;
          margin-top: 2rem;
        `}
      >
        <h3>Emotion의 장점</h3>
        <ul>
          <li>CSS-in-JS로 스타일과 컴포넌트를 함께 관리</li>
          <li>동적 스타일링이 쉬움</li>
          <li>TypeScript 지원</li>
          <li>중첩 선택자 지원</li>
        </ul>
      </div>
    </Container>
  );
}
