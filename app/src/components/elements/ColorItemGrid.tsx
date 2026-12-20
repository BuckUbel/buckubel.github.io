import React, {LegacyRef} from "react";
import styled from "styled-components";
import {StyledCompProps} from "../helper/types";


interface ColorItemGridProps extends StyledCompProps {
  size: number;
  pixelSize?: number;
  id?: string
}

function ColorItemGrid({className, children, id}: ColorItemGridProps) {
  return (
    <div id={id} className={className + " color-item-grid"}>
      {children}
    </div>
  );
}

export default styled(ColorItemGrid)`
  background-color: #2196F3;
  display: grid;
  grid-template-columns: repeat(${({size}) => size}, 1fr);
  grid-template-rows: repeat(${({size}) => size}, 1fr);
  grid-column-gap: 0;
  grid-row-gap: 0;
  width: ${({pixelSize}) => pixelSize ?? "400px"};
  height: ${({pixelSize}) => pixelSize ?? "400px"};
  max-width: 100%;
  aspect-ratio: 1 / 1;

  .color-rect {
    display: block;
    width: 100%;
    height: 100%;
  }
`;
