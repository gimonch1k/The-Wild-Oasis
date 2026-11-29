import styled, { css } from "styled-components";

const Heading = styled.h1`
  ${(props) =>
    props.as === "p" &&
    css`
      font-size: 30px;
      color: var(--color-green-700);
    `}
`;

export default Heading;
